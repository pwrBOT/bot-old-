const discord = require('discord.js')
module.exports = {
  name: 'bans',
  aliases: ['allbans', 'banned'],
  permissions: [],
  cooldown: 0,
  description: 'Displays All The Bans From The Server',

  run: async (client, MessageCreate, args) => {
    if (!MessageCreate.member.permissions.has('BAN_MEMBERS')) return

    let amount = 1
    const fetchBans = MessageCreate.guild.bans.fetch()
    const bannedMembers = (await fetchBans)
      .map((member) => `> __${amount++}.__ **${member.user.tag}** | (*${member.user.id}*) || \n> \`\`REASON: [${member.reason || 'No Reason Provided'}]\`\``)
      .join('\n\n')

    const bansEmbed = new discord.MessageEmbed()
      .setAuthor(`Bans for ${MessageCreate.guild.name}`, MessageCreate.guild.iconURL({ dynamic: true }))
      .setDescription(`${bannedMembers}`)
      .setFooter(`Amount: ${amount - 1}`)
      .setTimestamp()
      .setColor('RED')

    MessageCreate.channel.send({ embeds: [bansEmbed] })
  }
}
