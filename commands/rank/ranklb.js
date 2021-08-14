const Levels = require('discord-xp')
const discord = require('discord.js')

module.exports = {
  name: 'leaderboard',
  aliases: ['lb', 'serverrank'],
  cooldown: 120,
  permissions: ['SEND_MESSAGES'],
  description: 'Shows leaderboard for top players xp rank',

  run: async (client, MessageCreate, args) => {
    let top

    if (MessageCreate.guild.members.cache.size = 3) {
      top = 3
    } else if (MessageCreate.guild.members.cache.size = 5) {
      top = 3
    } else if (MessageCreate.guild.members.cache.size > 5 && MessageCreate.guild.members.cache.size < 10) {
      top = 5
    } else if (MessageCreate.guild.members.cache.size > 10 && MessageCreate.guild.members.cache.size < 20) {
      top = 10
    } else if (MessageCreate.guild.members.cache.size > 20) {
      top = 15
    }

    const Leaderboard = await Levels.fetchLeaderboard(MessageCreate.guild.id, top)
    console.log(Leaderboard)

    if (Leaderboard.length < 1) {
      return MessageCreate.channel.send('No one is ranked yet! Please make sure your level channel is set up!')
    }
    if (Leaderboard.length < top) {
      rawLeaderboard = await Levels.fetchLeaderboard(MessageCreate.guild.id, Leaderboard.length)
    } else rawLeaderboard = await Levels.fetchLeaderboard(MessageCreate.guild.id, top)

    const leaderboard = await Levels.computeLeaderboard(client, rawLeaderboard, true)

    const lb = leaderboard.map(u => `***${u.position}.***  | ${u.username}#${u.discriminator}\nLevel: **${u.level}**\nXP: ${u.xp.toLocaleString()}`)

    const lbEmbed = new discord.MessageEmbed()
      .setColor('#00ff1e')
      .setTitle(`This is the leaderboard is for the server  ${MessageCreate.guild.name}`)
      .setDescription(`‎${lb.join('\n\n')}`)
      .setTimestamp()

    MessageCreate.channel.send({ embeds: [lbEmbed] })
  }
}
