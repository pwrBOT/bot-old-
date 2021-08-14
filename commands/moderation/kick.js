const { Discord, MessageEmbed, client } = require('discord.js')
const branding = require('../../config.json').branding
const ms = require('ms')

module.exports = {
  name: 'kick',
  aliases: [''],
  description: 'Kicks a user from the guild/server',
  usage: 'p kick \`@user\` (reason)',

  run: async (client, MessageCreate, args) => {
    if (!MessageCreate.member.permissions.has('KICK_MEMBERS')) return MessageCreate.channel.send('You are not allowed to use the kick command!')
    const mentionedUser = MessageCreate.mentions.members.first()
    let reason = args.slice(1).join(' ')
    if (!reason) reason = 'No reason given'
    if (MessageCreate.member.roles.highest.position <= mentionedUser.roles.highest.position) return MessageCreate.channel.send('Sorry but you have to have higher roles then this person to use this command on them!')

    const kickEmbed = new MessageEmbed()
      .setTitle('⛔️ User kicked')
      .setDescription(`${mentionedUser.user.username} was kicked from ${MessageCreate.guild.name}`)
      .addField(
        'Reason:',
            `${reason}`
      )
      .setFooter(`${branding}`)
      .setTimestamp()
      .setColor('RED')

    // kick
    if (!args[0]) return MessageCreate.channel.send('You have to mention a user to kick. Example: \`p kick @user reason\`')
    if (!mentionedUser) return MessageCreate.channel.send('The User mentioned is not on the server.')

    try {
      await mentionedUser.send({ embeds: [kickEmbed] })
    } catch (err) {
      console.log(`I was unable to message user: ${mentionedUser.user.username} about his kick.`)
    }

    try {
      await MessageCreate.channel.send({ embeds: [kickEmbed] })
    } catch (err) {
      console.log(`I was unable to send the message into: ${MessageCreate.channel}`)
    }

    try {
      await mentionedUser.kick(reason)
    } catch (err) {
      console.log(`I was unable to kick user: ${mentionedUser.user.username}!`)
    }
  }

}
