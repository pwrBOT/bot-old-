const { discord, client, MessageCreate } = require('discord.js')
const token = require('../../config.json').token
const { exec } = require('child_process')

module.exports = {
  name: 'kill_bot',
  aliases: [''],
  description: '',
  permissions: ['ADMINISTRATOR'],

  run: async (client, MessageCreate) => {
    if (!MessageCreate.member.permissions.has('ADMINISTRATOR')) return MessageCreate.channel.send('You are no admin!')
    exec('forever stopall')
    process.exit(1)
  }
}
