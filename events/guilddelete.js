const Discord = require('discord.js')
const client = require('../index')

client.on('guildCreate', async (guild) => {
  // LOGGING IT IN DEV CHANNEL
  const devLogsChannel = await client.channels.cache.get('876659721732513792')

  const leftGuildEmbed = new Discord.MessageEmbed()
    .setTitle('Guild Left')
    .setColor('RED')
    .setAuthor(guild.name, guild.iconURL({ dynamic: true }))
    .setDescription(`**__New Guild Count:__** ${client.guilds.cache.size}\n` +
      `**__New Channel Count:__** ${client.channels.cache.size}\n` +
      `**__New Member Count:__** ${client.users.cache.size}\n`)
    .setFooter('Left')
    .setTimestamp()

  devLogsChannel.send({ embeds: [leftGuildEmbed] })
})
