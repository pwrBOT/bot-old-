module.exports = {
  name: 'queue',
  aliases: ['q'],
  permissions: ['SEND_MESSAGES'],
  cooldown: 1,

  run: async (client, MessageCreate, args) => {
    const queue = client.distube.getQueue(MessageCreate)
    if (!queue) return MessageCreate.channel.send(`${client.emotes.error} | There is nothing playing!`)
    const q = queue.songs.map((song, i) => `${i === 0 ? 'Playing:' : `${i}.`} ${song.name} - \`${song.formattedDuration}\``).join('\n')
    MessageCreate.channel.send(`${client.emotes.queue} | **Server Queue**\n${q}`)
  }
}
