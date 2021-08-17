module.exports = {
  name: 'test',
  aliases: [''],
  description: 'for testing',
  cooldown: 5,

  run: async (client, message, args) => {
    message.channel.send('TEST')
  }
}
