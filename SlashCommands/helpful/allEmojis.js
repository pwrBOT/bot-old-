const { MessageEmbed } = require('discord.js')

module.exports = {
  name: 'emojis',
  description: 'A list of emojis of current guild',

  run: async (client, interaction, args) => {
    const emojis = await interaction.guild.emojis.cache

    if (!emojis) {
      return interaction.reply('This server has no emojis')
    }

    const names = []
    const ids = []
    const emotes = []
    emojis.forEach(e => {
      emotes.push(`${e}`)
      names.push(`\`${e.name}\``)
      ids.push(`\`${e.id}\``)
    })

    const embed = new MessageEmbed()
      .setAuthor(`Requested By: ${interaction.user.tag}`, interaction.user.displayAvatarURL({ dynamic: true }))
      .addField('Emoji', emotes.join('\n'), true)
      .addField('Names', names.join('\n'), true)
      .addField('ID', ids.join('\n'), true)
      .setTitle(`Emojis For ${interaction.guild.name}`)

    interaction.reply({ embeds: [embed] })
  }
}
