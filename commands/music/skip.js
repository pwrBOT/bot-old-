module.exports = {
  name: 'skip',
  permissions: ['SEND_MESSAGES'],
  cooldown: 1,

  run: async (client, MessageCreate, args) => {
    const queue = client.distube.getQueue(MessageCreate)
    if (!queue) return MessageCreate.channel.send(`${client.emotes.error} | There is nothing in the queue right now!`)
    try {
      client.distube.skip(MessageCreate)
      MessageCreate.channel.send(`${client.emotes.success} | Skipped! Now playing:\n${queue.songs[0].name}`)
    } catch (e) {
      MessageCreate.channel.send(`${client.emotes.error} | ${e}`)
    }
  }
}
