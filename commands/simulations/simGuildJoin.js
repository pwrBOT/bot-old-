module.exports = {
  name: 'simguild',
  aliases: ['simguilds'],
  description: 'Simulate a person joining the server.',

  run: async (client, message) => {
    client.emit('guildCreate', message.guild)
  }
}
