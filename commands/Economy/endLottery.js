const guild = require('../../models/guild')

module.exports = {
  name: 'endlottery',
  aliases: ['lotteryend'],
  permissions: [],
  cooldown: 300,
  description: 'Buy into the lottery for 500 coins per ticket!',

  run: async (client, message, args) => {
    const data = await guild.findOne({ guildId: message.guild.id })
    if (data) {
      if (!data.tickets || data.tickets === 0) return message.channel.send('No One Participated In This Lottery')
      message.channel.send(`<@${data.members[Math.floor(Math.random() * data.members.length)]}> Has Won The LOTTERY!!!!`)
    } else {
      return message.channel.send('No one has entered the lottery')
    }
  }
}
