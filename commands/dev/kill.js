const { exec } = require('child_process')

module.exports = {
  name: 'kill_bot',
  aliases: [''],
  description: '',
  permissions: ['ADMINISTRATOR'],

  run: async (client, message) => {
    if (!message.member.permissions.has('ADMINISTRATOR')) return message.channel.send('You are no admin!');
    exec('forever stopall');
    process.exit(1);
  }
}
