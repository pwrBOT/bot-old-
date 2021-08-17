const Discord = require('discord.js')
const client = require('../index')
const guildSchema = require('../models/guild')

client.on('guildCreate', async (guild) => {
  // Finding A Channel In The Guild To Send A Message
  let channelToSendTo;
  guild.channels.cache.forEach((channel) => {
    if (channel.type === 'GUILD_TEXT' && !channelToSendTo && channel.permissionsFor(guild.me).has('SEND_MESSGES')) {
      channelToSendTo = channel
    }
  })

  // If Theres A Channel That The Bot Can Send Messages In It Will Then Send This Embed
  if (channelToSendTo) {
    const botWelcomeEmbed = new Discord.MessageEmbed()
      .setAuthor(guild.name, guild.iconURL({ dynamic: true }))
      .setTitle(`Thank You for inviting me to ${guild.name}!`)
      .setDescription('Use command `p help` to see all the commands! \nTo see a list of all the configurations you can do `p config`')
      .setTimestamp()
      .setFooter(client.user.username, client.user.displayAvatarURL({ dynamic: true }))

    channelToSendTo.send({ embeds: [botWelcomeEmbed] })
  }
  // Creating a guild schema
  const guildCheck = await guildSchema.findOne({ guildId: guild.id })
  if (!guildCheck) {
    const newGuild = await guildSchema.create({
      guildId: guild.id,
      language: 'en',
      prefix: 'p',
      tickets: 0,
      pot: 0
    })
    await newGuild.save()
  }

  // LOGGING IT IN DEV CHANNEL
  const devLogsChannel = await client.channels.cache.get('876659721732513792')

  const newGuildEmbed = new Discord.MessageEmbed()
    .setTitle('Guild Joined')
    .setColor('GREEN')
    .setAuthor(`Guild: ${guild.name}`, guild.iconURL({ dynamic: true }))
    .setDescription(`**__New Guild Count:__** ${client.guilds.cache.size}\n` +
      `**__New Channel Count:__** ${client.channels.cache.size}\n` +
      `**__New Member Count:__** ${client.users.cache.size}\n`)
    .setFooter('Joined')
    .setTimestamp()

  devLogsChannel.send({ embeds: [newGuildEmbed] })
})
