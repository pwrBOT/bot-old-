const Discord = require('discord.js')
module.exports = {
  name: 'slowmode',
  description: 'Sets the slowmode for a said channel',
  permissions: ['MANAGE_CHANNELS'],
  cooldown: 3,

  run: async (client, MessageCreate, args) => {
    if (!MessageCreate.member.permissions.has('MANAGE_CHANNELS')) {
      messages.channel.send({ embeds: [new Discord.MessageEmbed().setDescription('You Cannot do that, Missing Permissions: \`MANAGE_CHANNELS\`').setColor('RED')] })
      return
    }

    if (!args[0]) return MessageCreate.channel.send(new Discord.MessageEmbed().setDescription('Invalid Args: What do you want the slowmode to be set to?').setColor('RED'))
    if (isNaN(args[0])) return MessageCreate.channel.send(new Discord.MessageEmbed().setDescription('Please type a real number!').setColor('RED'))
    if (args[0] > 21600 || args[0] < 1) return MessageCreate.channel.send(new Discord.MessageEmbed().setDescription('Number must be between 1 - 21600').setColor('RED'))

    const channel = MessageCreate.mentions.channels.first() || MessageCreate.guild.channels.cache.get(args[1]) || MessageCreate.channel

    channel.setRateLimitPerUser(args[0])
    const embed = new Discord.MessageEmbed()
      .setDescription(`Slow Mode set to ${args[0]}`)
      .setColor('RED')

    MessageCreate.channel.send({ embeds: [embed] })

      .catch((e) => {
        MessageCreate.channel.send('Error Occured!')
        e ? console.error(e) : console.log('Uknown Error')
      })
  }
}
