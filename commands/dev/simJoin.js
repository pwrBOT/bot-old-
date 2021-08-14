module.exports = {
  name: 'simjoin',
  aliases: ['join'],
  description: 'Simulate a person joining the server.',

  run: async (client, message) => {
    client.on('guildMemberAdd', member => {
      message.channel.send(`${member} has joined the server!`);
    })
    
    client.emit('guildMemberAdd', message.member);
  }
}
