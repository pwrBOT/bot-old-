const { discord, client, MessageCreate, MessageEmbed } = require('discord.js')
const branding = require('../../config.json').branding
const prefix = require('../../config.json').prefix
const token = require('../../config.json').token
const { exec } = require('child_process')

module.exports = {
  name: 'restart',
  aliases: ['r'],
  description: 'Dev-Bot-Restart.',
  permissions: ['ADMINISTRATOR'],

  run: async (client, MessageCreate) => {
    if (!MessageCreate.member.permissions.has('ADMINISTRATOR')) return MessageCreate.channel.send('You are no admin!')

    const embed = new MessageEmbed()
      .setTitle('⚠️ Bot-Restart')
      .setDescription(`User ${MessageCreate.author} triggered a bot restart!`)
      .setFooter(`${branding}`)
      .setTimestamp()
      .setColor('RED')

    await MessageCreate.channel.send({ embeds: [embed] })
    let timer = 5
    var interval = setInterval(() => {
      if (timer == 0) {
        clearInterval(interval)
        MessageCreate.channel.send('Restaaaaaaaart!')
        exec('forever restartall')
      } else {
        MessageCreate.channel.send(String(timer))
        timer--
      }
    }, 1000)
  }
}
