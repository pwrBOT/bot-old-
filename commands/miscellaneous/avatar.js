const Discord = require('discord.js')

module.exports = {
  name: 'avatar',
  aliases: ['icon', 'pfp', 'profilepic', 'av'],
  cooldown: 3,
  description: 'Return a user(s) profile picture!',
  permissions: ['SEND_MESSAGES'],

  run: async (client, message, args) => {
    const selfEmbed = new Discord.MessageEmbed()
      .setAuthor(`${message.author.tag}\'s Avatar`, message.author.displayAvatarURL({ dynamic: true }))
      .setImage(message.author.displayAvatarURL({ dynamic: true }));

    if (!args[0]) {
      return message.channel.send({ embeds: [selfEmbed] });
    }

    const user = message.mentions.members.first() || message.guild.members.cache.get(args[0]);

    const userEmbed = new Discord.MessageEmbed()
      .setAuthor(`${user.user.tag}\'s Avatar`, user.user.displayAvatarURL({ dynamic: true }))
      .setImage(user.user.displayAvatarURL({ dynamic: true }))
      .setFooter(`Requested By: ${message.author.tag}`, message.author.displayAvatarURL({ dynamic: true }));

    message.channel.send({ embeds: [userEmbed] });
  }
}
