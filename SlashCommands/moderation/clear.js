const { DiscordAPIError, client, MessageEmbed } = require('discord.js')
const branding = require('../../config.json').branding
const prefix = require('../../config.json').prefix
const { readdirSync } = require('fs')
const translate = require('translate')
const guild = require('../../models/guild')

module.exports = {
  name: 'clear',
  aliases: ['löschen'],
  description: 'Deletes messages',
  options: [
    { name: 'number', type: 'INTEGER', description: 'How much messages you want to delete?', required: true }
  ],

  run: async (client, interaction, args, lang) => {
    if (!args[0]) return interaction.editReply(`${lang.MIN_ONE_MSG_DELETE}`)
    if (isNaN(args[0])) return interaction.editReply(`${lang.ENTER_A_NUMBER}`)
    if (args[0] > 100) return interaction.editReply(`${lang.NUMBER_UNDER_100}`)
    if (args[0] < 1) return interaction.editReply(`${lang.AMOUNT_OF_MESSAGES}`)

    const embed = new MessageEmbed()
      .setTitle(`✅ ${args[0]} ${lang.DELETED_MSG}`)
      .setFooter(`${branding}`)
      .setTimestamp()
      .setColor('GREEN')

    await interaction.channel.messages.fetch({ limit: (Number(args[0]) + 1) }).then(async (messages) => {
      interaction.channel.bulkDelete(messages)
      const sendEmbed = await interaction.channel.send({ embeds: [embed] })
      setTimeout(async () => sendEmbed.delete(), 3000)
    })
  }
}
