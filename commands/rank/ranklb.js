const Levels = require('discord-xp')
const discord = require('discord.js')

module.exports = {
  name: 'leaderboard',
  aliases: ['lb', 'serverrank'],
  cooldown: 120,
  permissions: ['SEND_MESSAGES'],
  description: 'Shows leaderboard for top players xp rank',

  run: async (client, message, args) => {
    // find the right amount of users to fetch idk?
    let top
    if (message.guild.members.cache.size = 3) { top = 3 }
    if (message.guild.members.cache.size = 5) { top = 3 }
    if (message.guild.members.cache.size > 5 && message.guild.members.cache.size < 10) { top = 5 }
    if (message.guild.members.cache.size > 10 && message.guild.members.cache.size < 20) { top = 10 }
    if (message.guild.members.cache.size > 20) { top = 15 }

    const Leaderboard = await Levels.fetchLeaderboard(message.guild.id, top)
    console.log(Leaderboard)

    if (Leaderboard.length < 1) {
      return message.channel.send('No one is ranked yet! Please make sure your level channel is set up!')
    }
    let rawLeaderboard
    if (Leaderboard.length < top) {
      rawLeaderboard = await Levels.fetchLeaderboard(message.guild.id, Leaderboard.length)
    } else rawLeaderboard = await Levels.fetchLeaderboard(message.guild.id, top)

    const leaderboard = await Levels.computeLeaderboard(client, rawLeaderboard, true)

    const lb = leaderboard.map(u => `***${u.position}.***  | ${u.username}#${u.discriminator}\nLevel: **${u.level}**\nXP: ${u.xp.toLocaleString()}`)

    const lbEmbed = new discord.MessageEmbed()
      .setColor('#00ff1e')
      .setTitle(`This is the leaderboard is for the server  ${message.guild.name}`)
      .setDescription(`‎${lb.join('\n\n')}`)
      .setTimestamp()

    message.channel.send({ embeds: [lbEmbed] })
  }
}
