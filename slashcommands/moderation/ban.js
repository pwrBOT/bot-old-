const branding = require('../../config.json').branding

module.exports = {
  name: 'ban',
  aliases: [''],
  description: 'Bans a user from the guild/server',
  userperms: ['BAN_MEMBERS'],
  botperms: ['BAN_MEMBERS'],
  options: [
    { name: 'target', type: 'USER', description: 'Who would you like to ban?', required: true },
    { name: 'reason', type: 'STRING', description: 'Why would you like to ban?' }
  ],

  run: async (client, interaction, args, Discord, guild) => {
    const mentionedUser = interaction.guild.members.cache.get(args[0])
    let reason = args.slice(1).join(' ')
    if (!args[0]) return interaction.editReply('You have to mention a user to ban. Example: \`p ban @user reason\` or \`p ban <User ID>\`')
    if (!reason) reason = 'No reason given'
    if (!mentionedUser) return interaction.editReply('The User mentioned is not on the server.')
    if (interaction.member.roles.highest.position <= mentionedUser.roles.highest.position) return interaction.editReply('Sorry but you have to have higher roles then this person to use this command on them!')
    if (!mentionedUser.bannable) return interaction.editReply('I cannot ban this user! Do they have a higher role? Do I have ban permissions?')

    const banEmbed = new Discord.MessageEmbed()
      .setTitle('⛔️ User banned')
      .setDescription(`${mentionedUser.user.tag} was banned from ${interaction.guild.name}`)
      .addFields(
        { name: 'Reason:', value: `${reason}`, inline: true },
        { name: 'Kicked By:', value: `${interaction.member.user.tag}`, inline: true }
      )
      .setFooter(`${branding}`)
      .setTimestamp()
      .setColor('RED')

    // Send Message To Banned Member
    try {
      await mentionedUser.send({ embeds: [banEmbed] })
    } catch (err) {
      console.log(`I was unable to message user: ${mentionedUser.user.username} about his ban.`)
    }

    // Banning The Member
    try {
      await mentionedUser.ban({ reason: reason2 })
    } catch (err) {
      console.log(`I was unable to ban user: ${mentionedUser.user.username}!\n\n(${err})`)
    }

    // Send Message To Channel Confirming Ban
    try {
      await interaction.editReply({ embeds: [banEmbed] })
    } catch (err) {
      console.log(`I was unable to send the message into: ${interaction.channel.name}`)
    }

    // Send To Log Channel
    if (guild.logsChannel) {
      try {
        const logChannel = await interaction.guild.channels.cache.get(guild.logsChannel)
        if (logChannel) {
          await logChannel.send({ embeds: [banEmbed] })
        }
      } catch (err) {
        console.log('I was unable to message the servers log channel about this ban.')
      }
    }
  }

}
