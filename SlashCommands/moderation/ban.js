const { Discord, MessageEmbed, client } = require('discord.js')
const branding = require('../../config.json').branding

module.exports = {
  name: 'ban',
  aliases: [''],
  description: 'Bans a user from the guild/server',
  options: [
    { name: 'target', type: 'USER', description: 'Who would you like to ban?', required: true },
    { name: 'reason', type: 'STRING', description: 'Why would you like to ban?', required: true }
  ],

  run: async (client, interaction, args) => {
    if (!interaction.member.permissions.has('BAN_MEMBERS')) return interaction.channel.send('You are not allowed to use the ban command!')
    const mentionedUser = interaction.guild.members.cache.get(args[0])
    let reason2 = args.slice(1).join(' ')
    if (!args[0]) return interaction.editReply('You have to mention a user to ban. Example: \`p ban @user reason\` or \`p ban <Users ID>\`')
    if (!reason2) reason2 = 'No reason given'
    if (!mentionedUser) return interaction.editReply('The User mentioned is not on the server.')
    if (interaction.member.roles.highest.position <= mentionedUser.roles.highest.position) return interaction.editReply('Sorry but you have to have higher roles then this person to use this command on them!')
    if (!mentionedUser.bannable) return interaction.editReply('I cannot ban this user! Do they have a higher role? Do I have ban permissions?')

    const banEmbed = new MessageEmbed()
      .setTitle('⛔️ User banned')
      .setDescription(`${mentionedUser.user.username} was banned from ${interaction.guild.name}`)
      .addFields(
        { name: 'Reason:', value: `${reason}`, inline: true },
        { name: 'Kicked By:', value: `${interaction.member.user}`, inline: true }
      )
      .setFooter(`${branding}`)
      .setTimestamp()
      .setColor('RED')

    // kick
    try {
      await mentionedUser.send({ embeds: [banEmbed] })
    } catch (err) {
      console.log(`I was unable to message user: ${mentionedUser.user.username} about his ban.`)
    }

    try {
      await interaction.editReply({ embeds: [banEmbed] })
    } catch (err) {
      console.log(`I was unable to send the message into: ${interaction.channel.name}`)
    }

    try {
      await mentionedUser.ban({ reason: reason2 })
    } catch (err) {
      console.log(`I was unable to ban user: ${mentionedUser.user.username}!\n\n(${err})`)
    }
  }

}
