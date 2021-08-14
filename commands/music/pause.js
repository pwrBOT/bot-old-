module.exports = {
  name: 'pause',
  aliases: ['pause', 'hold'],
  permissions: ['SEND_MESSAGES'],
  cooldown: 1,

  run: async (client, MessageCreate, args) => {
    const queue = client.distube.getQueue(MessageCreate)
    if (!queue) return MessageCreate.channel.send(`${client.emotes.error} | There is nothing in the queue right now!`)
    if (queue.pause) {
      client.distube.resume(MessageCreate)
      return MessageCreate.channel.send('Resumed the song!')
    }
    client.distube.pause(MessageCreate)
    MessageCreate.channel.send('Paused the song!')
  }
}
