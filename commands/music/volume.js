module.exports = {
  name: 'volume',
  aliases: ['v', 'set', 'set-volume'],
  permissions: ['SEND_MESSAGES'],
  cooldown: 1,

  run: async (client, MessageCreate, args) => {
    const queue = client.distube.getQueue(MessageCreate)
    if (!queue) return MessageCreate.channel.send(`${client.emotes.error} | There is nothing in the queue right now!`)
    if (args[0] > 200) return MessageCreate.channel.send('Please keep the number between 0-200')
    const volume = parseInt(args[0])
    if (isNaN(volume)) return MessageCreate.channel.send(`${client.emotes.error} | Please enter a valid number!`)
    client.distube.setVolume(MessageCreate, volume)
    MessageCreate.channel.send(`${client.emotes.success} | Volume set to \`${volume}\``)
  }
}
