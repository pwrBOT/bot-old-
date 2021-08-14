const discord = require('discord.js')
module.exports = {
  name: 'avatar',
  aliases: ['icon', 'pfp', 'profilepic', 'av'],
  cooldown: 3,
  description: 'Return a user(s) profile picture!',
  permissions: ['SEND_MESSAGES'],

  run: async (client, MessageCreate, args) => {
    const selfEmbed = new discord.MessageEmbed()
      .setAuthor(`${MessageCreate.author.tag}\'s Avatar`, MessageCreate.author.displayAvatarURL({ dynamic: true }))
      .setImage(MessageCreate.author.displayAvatarURL({ dynamic: true }))

    if (!args[0]) {
      return MessageCreate.channel.send({ embeds: [selfEmbed] })
    }

    const user = MessageCreate.mentions.members.first() || MessageCreate.guild.members.cache.get(args[0])

    const userEmbed = new discord.MessageEmbed()
      .setAuthor(`${user.user.tag}\'s Avatar`, user.user.displayAvatarURL({ dynamic: true }))
      .setImage(user.user.displayAvatarURL({ dynamic: true }))
      .setFooter(`Requested By: ${MessageCreate.author.tag}`, MessageCreate.author.displayAvatarURL({ dynamic: true }))

    MessageCreate.channel.send({ embeds: [userEmbed] })
  }
}
