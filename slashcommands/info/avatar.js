const { Client, CommandInteraction, MessageEmbed } = require('discord.js')

module.exports = {
  name: 'avatar',
  description: 'Displays the avatar of the mentioned user',
  options: [{ name: 'target', type: 'USER', description: 'Whose avatar you want to see', required: false }],

  /**
     *
     * @param {Client} client
     * @param {CommandInteraction} interaction
     * @param {String[]} args
     */
  run: async (client, interaction, args) => {
    const member = interaction.guild.members.cache.get(args[0]) || interaction.guild.members.cache.get(interaction.user.id)
    const embed = new MessageEmbed()
      .setTitle(`${member.displayName}\'s Avatar`)
      .setImage(member.user.displayAvatarURL({ size: 4096, dynamic: true }))
      .setColor('RANDOM')
    interaction.editReply({ embeds: [embed] })
  }
}
