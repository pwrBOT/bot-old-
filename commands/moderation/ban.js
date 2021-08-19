const { MessageEmbed } = require('discord.js')
const branding = require('../../config.json').branding

module.exports = {
  name: 'ban',
  aliases: [''],
  description: 'Bans a user from the guild/server',
  userperms: ['BAN_MEMBERS'],
  botperms: ['BAN_MEMBERS'],
  usage: 'p ban `@user` (reason)',

  run: async (client, message, args) => {
    if (!message.member.permissions.has('BAN_MEMBERS')) return message.channel.send('You are not allowed to use the ban command!')
    const mentionedUser = message.mentions.members.first() || message.guild.members.cache.get(args[0])
    let reason = args.slice(1).join(' ')
    if (!reason) reason = 'No reason given'
    if (message.member.roles.highest.position <= mentionedUser.roles.highest.position) return message.channel.send('Sorry but you have to have higher roles then this person to use this command on them!')
    if (!mentionedUser.bannable) return message.reply('I cannot ban this user! Do they have a higher role? Do I have ban permissions?')

    const banEmbed = new MessageEmbed()
      .setTitle('⛔️ User banned')
      .setDescription(`${mentionedUser.user.username} was banned from ${message.guild.name}`)
      .addField(
        'Reason:',
        `${reason}`
      )
      .setFooter(`${branding}`)
      .setTimestamp()
      .setColor('RED')

    // kick
    if (!args[0]) return message.channel.send('You have to mention a user to ban. Example: `p ban @user reason` or `p ban <Users ID>`')
    if (!mentionedUser) return message.channel.send('The User mentioned is not on the server.')
    try {
      await mentionedUser.send({ embeds: [banEmbed] })
    } catch (err) {
      console.log(`I was unable to message user: ${mentionedUser.user.username} about his kick.`)
    }

    try {
      await message.channel.send({ embeds: [banEmbed] })
    } catch (err) {
      console.log(`I was unable to send the message into: ${message.channel}`)
    }

    try {
      await mentionedUser.kick(reason)
    } catch (err) {
      console.log(`I was unable to ban user: ${mentionedUser.user.username}!`)
    }
  }
}
