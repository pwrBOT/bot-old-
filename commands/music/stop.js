module.exports = {
  name: 'stop',
  aliases: ['disconnect', 'leave'],
  permissions: ['SEND_MESSAGES'],
  cooldown: 1,

  run: async (client, MessageCreate, args) => {
    const queue = client.distube.getQueue(MessageCreate)
    if (!queue) return MessageCreate.channel.send(`${client.emotes.error} | There is nothing in the queue right now!`)
    client.distube.stop(MessageCreate)
    MessageCreate.channel.send(`${client.emotes.success} | Stopped!`)
  }
}
