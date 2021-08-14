module.exports = {
  name: 'simjoin',
  aliases: ['join'],
  description: 'Simulate a person joining the server.',

  run: async (client, MessageCreate) => {
    client.on('guildMemberAdd', member => {
      MessageCreate.channel.send(`${member} has joined the server!`)
    })
    client.emit('guildMemberAdd', MessageCreate.member)
  }
}
