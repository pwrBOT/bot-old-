module.exports = {
  name: 'resume',
  aliases: ['resume', 'unpause'],
  permissions: ['SEND_MESSAGES'],
  cooldown: 1,

  run: async (client, MessageCreate, args) => {
    const queue = client.distube.getQueue(MessageCreate)
    if (!queue) return MessageCreate.channel.send(`${client.emotes.error} | There is nothing in the queue right now!`)
    client.distube.resume(MessageCreate)
    MessageCreate.channel.send('Resumed the song for you :)')
  }
}
