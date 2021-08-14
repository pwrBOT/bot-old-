const { Discord, MessageEmbed, client } = require('discord.js')
const branding = require('../../config.json').branding
const ms = require('ms')

module.exports = {
  name: 'ban',
  aliases: [''],
  description: 'Bans a user from the guild/server',
  usage: 'p ban \`@user\` (reason)',

  run: async (client, MessageCreate, args) => {
    if (!MessageCreate.member.permissions.has('BAN_MEMBERS')) return MessageCreate.channel.send('You are not allowed to use the ban command!')
    const mentionedUser = MessageCreate.mentions.members.first() || MessageCreate.guild.members.cache.get(args[0])
    let reason = args.slice(1).join(' ')
    if (!reason) reason = 'No reason given'
    if (MessageCreate.member.roles.highest.position <= mentionedUser.roles.highest.position) return MessageCreate.channel.send('Sorry but you have to have higher roles then this person to use this command on them!')
    if (!member.bannable) return MessageCreate.reply('I cannot ban this user! Do they have a higher role? Do I have ban permissions?')

    const banEmbed = new MessageEmbed()
      .setTitle('⛔️ User banned')
      .setDescription(`${mentionedUser.user.username} was banned from ${MessageCreate.guild.name}`)
      .addField(
        'Reason:',
            `${reason}`
      )
      .setFooter(`${branding}`)
      .setTimestamp()
      .setColor('RED')

    // kick
    if (!args[0]) return MessageCreate.channel.send('You have to mention a user to ban. Example: \`p ban @user reason\` or \`p ban <Users ID>\`')
    if (!mentionedUser) return MessageCreate.channel.send('The User mentioned is not on the server.')
    try {
      await mentionedUser.send({ embeds: [banEmbed] })
    } catch (err) {
      console.log(`I was unable to message user: ${mentionedUser.user.username} about his kick.`)
    }

    try {
      await MessageCreate.channel.send({ embeds: [banEmbed] })
    } catch (err) {
      console.log(`I was unable to send the message into: ${MessageCreate.channel}`)
    }

    try {
      await mentionedUser.kick(reason)
    } catch (err) {
      console.log(`I was unable to ban user: ${mentionedUser.user.username}!`)
    }
  }

}
