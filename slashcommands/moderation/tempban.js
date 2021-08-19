const { MessageEmbed } = require('discord.js')
const branding = require('../../config.json').branding
const ms = require('ms')

module.exports = {
  name: 'tempban',
  aliases: [''],
  description: 'Temporarily bans a user from the guild/server',
  options: [
    { name: 'target', type: 'USER', description: 'Who would you like to ban?', required: true },
    { name: 'time', type: 'STRING', description: 'How long would you like to ban?', required: true },
    { name: 'reason', type: 'STRING', description: 'Why would you like to ban?', required: true }
  ],

  run: async (client, interaction, args) => {
    if (!interaction.member.permissions.has('BAN_MEMBERS')) return interaction.channel.send('You are not allowed to use the ban command!')
    const mentionedUser = interaction.guild.members.cache.get(args[0])

    const reason = args.slice(2).join(' ')
    const time = args[1]

    if (!args[0]) return interaction.editReply('You have to mention a user to tempban. Example: `p tempban @user time reason`')
    if (!mentionedUser) return interaction.editReply('The User mentioned is not on the server.')
    if (interaction.member.roles.highest.position <= mentionedUser.roles.highest.position) return interaction.channel.send('Sorry but you have to have higher roles then this person to use this command on them!')
    if (!mentionedUser.bannable) return interaction.editReply('This user cant be banned')
    if (!time) return interaction.editReply('You must state a time to tempban this member. Example: `p tempban @user 7h reason`')
    if (!reason) return interaction.editReply('You must state a reason to tempban this member. Example: `p tempban @user 7h reason`')

    const banEmbed = new MessageEmbed()
      .setTitle('⛔️ User temporary banned')
      .setDescription(`User @${mentionedUser.user.username} is temp banned for ${time}.`)
      .addFields(
        { name: 'Reason:', value: `${reason}`, inline: true },
        { name: 'Duration:', value: `${time}`, inline: true },
        { name: 'Banned By:', value: `${interaction.member.user}`, inline: true }
      )
      .setFooter(`${branding}`)
      .setTimestamp()
      .setColor('RED')

    const unbanEmbed = new MessageEmbed()
      .setTitle('✅ User unbanned')
      .setDescription(`User @${mentionedUser.user.username} has been unbanned after ${time} of ban.`)
      .setFooter(`${branding}`)
      .setTimestamp()
      .setColor('GREEN')

    // temp-ban

    await mentionedUser.ban({
      hours: time,
      reason: reason
    }).catch(err => console.log(`I was unable to ban user: ${mentionedUser.user.username}! \n ERR: ${err}`))

    await mentionedUser.send({ embeds: [banEmbed] }).catch(err => console.log(`I was unable to message user: ${mentionedUser.user.username} about his temp ban. \n ERR: ${err}`))
    await interaction.editReply({ embeds: [banEmbed] }).catch(err => console.log(`I was unable to send the message into: ${interaction.channel} \n ERR: ${err}`))

    setTimeout(async () => {
      await interaction.guild.members.unban(mentionedUser)
      interaction.channel.send({ embeds: [unbanEmbed] })
    }, ms(time))
  }

}
