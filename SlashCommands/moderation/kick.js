const { Discord, MessageEmbed, client } = require('discord.js')
const branding = require('../../config.json').branding

module.exports = {
  name: 'kick',
  aliases: [''],
  description: 'Kicks a user from the guild/server',
  options: [
    { name: 'target', type: 'USER', description: 'Who would you like to kick?', required: true },
    { name: 'reason', type: 'STRING', description: 'Why would you like to kick?', required: true }
  ],

  run: async (client, interaction, args) => {
    if (!interaction.member.permissions.has('KICK_MEMBERS')) return interaction.channel.send('You are not allowed to use the kick command!')
    const mentionedUser = interaction.guild.members.cache.get(args[0])
    let reason = args.slice(1).join(' ')
    if (!reason) reason = 'No reason given'
    if (!mentionedUser) return interaction.editReply('The User mentioned is not on the server.')
    if (!args[0]) return interaction.editReply('You have to mention a user to kick. Example: \`p kick @user reason\`')
    if (interaction.member.roles.highest.position <= mentionedUser.roles.highest.position) return interaction.channel.send('Sorry but you have to have higher roles then this person to use this command on them!')

    const kickEmbed = new MessageEmbed()
      .setTitle('⛔️ User kicked')
      .setDescription(`${mentionedUser.user.username} was kicked from ${interaction.guild.name}`)
      .addFields(
        { name: 'Reason:', value: `${reason}`, inline: true },
        { name: 'Kicked By:', value: `${interaction.member.user}`, inline: true }
      )
      .setFooter(`${branding}`)
      .setTimestamp()
      .setColor('RED')

    // kick

    try {
      await mentionedUser.send({ embeds: [kickEmbed] })
    } catch (err) {
      console.log(`I was unable to message user: ${mentionedUser.user.username} about his kick.`)
    }

    try {
      await interaction.editReply({ embeds: [kickEmbed] })
    } catch (err) {
      console.log(`I was unable to send the message into: ${interaction.channel}`)
    }

    try {
      await mentionedUser.kick(reason)
    } catch (err) {
      console.log(`I was unable to kick user: ${mentionedUser.user.username}!`)
    }
  }

}
