const { MessageEmbed } = require('discord.js')
const branding = require('../../config.json').branding
const ms = require('ms')

module.exports = {
  name: 'tempban',
  aliases: [''],
  description: 'Temporarily bans a user from the guild/server',
  usage: 'p ban `@user` (reason) <time>',
  expectedArgs: '+tempban @User Time Reason', // Optional

  run: async (client, message, args) => {
    if (!message.member.permissions.has('BAN_MEMBERS')) return message.channel.send('You are not allowed to use the ban command!')
    const mentionedUser = message.mentions.members.first()

    const reason = args.slice(2).join(' ')
    const time = args[1]

    if (message.member.roles.highest.position <= mentionedUser.roles.highest.position) return message.channel.send('Sorry but you have to have higher roles then this person to use this command on them!')
    if (!args[0]) return message.channel.send('You have to mention a user to tempban. Example: `p tempban @user time reason`')
    if (!mentionedUser) return message.channel.send('The User mentioned is not on the server.')
    if (!mentionedUser.bannable) return message.channel.send('This user cant be banned')
    if (mentionedUser.roles.highest.position >= message.member.roles.highest.position) return message.channel.send('You cant tempban this user')
    if (!time) return message.channel.send('You must state a time to tempban this member. Example: `p tempban @user 7h reason`')
    if (!reason) return message.channel.send('You must state a reason to tempban this member. Example: `p tempban @user 7h reason`')

    const banEmbed = new MessageEmbed()
      .setTitle('⛔️ User temporary banned')
      .setDescription(`User @${mentionedUser.user.username} is temp banned for ${time}.`)
      .addFields(
        { name: 'Reason:', value: `${reason}`, inline: true },
        { name: 'Duration:', value: `${time}`, inline: true },
        { name: 'Banned By:', value: `${message.author}`, inline: true }
      )
      .setFooter(`${branding}`)
      .setTimestamp()
      .setColor('RED')

    const unbanEmbed = new MessageEmbed()
      .setTitle('✅ User unbanned')
      .setDescription(`User @${mentionedUser.user.username} has been unbanned after ${time}!`)
      .setFooter(`${branding}`)
      .setTimestamp()
      .setColor('GREEN')

    // temp-ban
    await mentionedUser.ban({
      hours: time,
      reason: reason
    }).catch(err => console.log(`I was unable to ban user: ${mentionedUser.user.username}! \n ERR: ${err}`))

    await mentionedUser.send({ embeds: [banEmbed] }).catch(err => console.log(`I was unable to message user: ${mentionedUser.user.username} about his temp ban. \n ERR: ${err}`))
    await message.channel.send({ embeds: [banEmbed] }).catch(err => console.log(`I was unable to send the message into: ${message.channel} \n ERR: ${err}`))

    setTimeout(async () => {
      await message.guild.members.unban(mentionedUser)
      message.channel.send({ embeds: [unbanEmbed] })
    }, ms(time))
  }
}
