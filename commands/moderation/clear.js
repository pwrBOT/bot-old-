const { DiscordAPIError, client, MessageEmbed } = require('discord.js')
const branding = require('../../config.json').branding
const prefix = require('../../config.json').prefix
const { readdirSync } = require('fs')
const translate = require('translate')
const guild = require('../../models/guild')

module.exports = {
  name: 'clear',
  aliases: ['löschen'],
  description: 'Deletes an amount of messages',

  run: async (client, message, args, lang) => {
    
    if (!args[0]) return message.reply(`${lang.MIN_ONE_MSG_DELETE}`)
    if (isNaN(args[0])) return message.reply(`${lang.ENTER_A_NUMBER}`)
    if (args[0] > 100) return message.reply(`${lang.NUMBER_UNDER_100}`)
    if (args[0] < 1) return message.reply(`${lang.AMOUNT_OF_MESSAGES}`)

    const { guild } = message
    const embed = new MessageEmbed()
      .setTitle(`✅ ${args[0]} ${lang.DELETED_MSG}`)
      .setFooter(`${branding}`)
      .setTimestamp()
      .setColor('GREEN')

    await message.channel.messages.fetch({ limit: (Number(args[0]) + 1) }).then(async (messages) => {
      message.channel.bulkDelete(messages)
      const sendEmbed = await message.channel.send({ embeds: [embed] })
      setTimeout(async () => sendEmbed.delete(), 3000)
    
    })
  }
}
