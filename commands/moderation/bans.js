const Discord = require('discord.js')

module.exports = {
  name: 'bans',
  aliases: ['allbans', 'banned'],
  permissions: [],
  cooldown: 0,
  description: 'Displays All The Bans From The Server',

  run: async (client, message, args) => {
    if (!message.member.permissions.has('BAN_MEMBERS')) return;

    let amount = 1;
    const fetchBans = message.guild.bans.fetch();
    const bannedMembers = (await fetchBans)
      .map((member) => `> __${amount++}.__ **${member.user.tag}** | (*${member.user.id}*) || \n> \`\`REASON: [${member.reason || 'No Reason Provided'}]\`\``)
      .join('\n\n');

    const bansEmbed = new Discord.MessageEmbed()
      .setAuthor(`Bans for ${message.guild.name}`, message.guild.iconURL({ dynamic: true }))
      .setDescription(`${bannedMembers}`)
      .setFooter(`Amount: ${amount - 1}`)
      .setTimestamp()
      .setColor('RED');

    message.channel.send({ embeds: [bansEmbed] });
  }
}
