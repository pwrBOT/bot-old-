require('dotenv').config()
const Discord = require('discord.js')
const Guild = require('../../models/guild')

module.exports = {
  name: 'config',
  aliases: [],
  permissions: ['SEND_MESSAGES'],
  cooldown: 1,

  run: async (client, message, args) => {
    const nothing = new Discord.MessageEmbed()
      .setTitle('nothing is set up')
      .setDescription('Usage {prefix}<section-name> [value]\n\n\n' +
        '**__General__**\n​\n' +
        '👋 **Welcome Channel** 👋:   Section Name : **welcomechannel**\n​' +
        '🏃‍♂️ Goodbye Channel 🏃‍♂️:   Section Name : **leavechannel**\n​' +
        '🤖 Level Channel 🤖:   Section Name : **levelchannel**\n​' +
        '💌 Ticket Channel 💌:   Section Name : **ticketparent** (Meaning the catagory)\n​' +
        '📄 **Language** 📄:   Section Name : **language**\n' +
        '🤖 **Chat Bot Channel** 🤖:   Section Name : **chatbotchannel**\n​' +
        '⚙️ **Prefix** ⚙️:   Section Name : **prefix**\n​\n\n' +
        '**__Moderations__**\n​\n' +
        '📄 Logs Channel 📄:   Section Name : **logchannel**\n​' +
        '👥 Member Role 👥:   Section Name : **memberrole**\n​' +
        '🔇 Mute Role 🔇:   Section Name : **muterole**\n​\n\n' +
        '**__Features__**\n​\n' +
        '⚙️ Autorole ⚙️:   Section Name : **autorole**\n​' +
        '⚙️ Anticurse ⚙️:   Section Name : **anticurse enable/disable**\n​')
      .setColor('RED')

    const data = await Guild.findOne({ guildId: message.guild.id })
    if (!data) return message.channel.send({ embeds: [nothing] })

    // Chat Bot Channel
    let chatbotchannel
    if (!data.chatbotChannel) {
      chatbotchannel = '`Not Set Up`'
    } else chatbotchannel = `<#${data.chatbotChannel}>`
    // Welcome Channel
    let welcomeChannel
    if (!data.welcomeChannel) {
      welcomeChannel = '`Not Set Up`'
    } else welcomeChannel = `<#${data.welcomeChannel}>`
    // Leave Channel
    let leaveChannel
    if (!data.leaveChannel) {
      leaveChannel = '`Not Set Up`'
    } else leaveChannel = `<#${data.leaveChannel}>`
    // Level Channel
    let levelChannel
    if (!data.levelChannel) {
      levelChannel = '`Not Set Up`'
    } else levelChannel = `<#${data.levelChannel}>`
    // Ticket Channel
    let ticketParent
    if (!data.ticketParent) {
      ticketParent = '`Not Set Up`'
    } else ticketParent = `<#${data.ticketParent}>`
    // Log Channel
    let logsChannel
    if (!data.logsChannel) {
      logsChannel = '`Not Set Up`'
    } else logsChannel = `<#${data.logsChannel}>`
    // |=================================================================================|
    // |=================================================================================|
    // |                                | THE EMBED |                                    |
    // |=================================================================================|
    // |=================================================================================|

    const ConfigEmbed = new Discord.MessageEmbed()
      .setTitle(`${message.guild.name}'s Configuration`)
      .setThumbnail(message.guild.iconURL({ dynamic: true }))
      .setDescription(`Usage ${data.prefix}<section-name> [value]\n\n\n` +
          '***__General__***\n\n' +
          `⚙️ **Prefix** ⚙️:   \`${data.prefix || '`Not Set Up`'}\`\n` +
          `📄 **Language** 📄:   \`${data.language || '`Not Set Up`'}\`\n` +
          `👋 **Welcome Channel** 👋:   ${welcomeChannel}\n` +
          `🏃‍♂️ **Goodbye Channel** 🏃‍♂️:   ${leaveChannel}\n` +
          `🤖 **Level Channel** 🤖:   ${levelChannel}\n` +
          `💌 **Ticket Channel** 💌:   ${ticketParent}\n\n\n` +
          '***__Moderations__***\n\n' +
          `📄 **Logs Channel** 📄:   ${logsChannel}\n` +
          `👥 **Member Role** 👥:   ${data.memberRole || '`Not Set Up`'}\n` +
          `🔇 **Mute Role** 🔇:   ${data.muteRole || '`Not Set Up`'}\n\n\n` +
          '***__Features__***\n\n' +
          `⚙️ **Autorole** ⚙️:   \`${data.autoRole || 'Not Set Up (default is off)'}\`\n` +
          `⚙️ **Anticurse** ⚙️:   \`${data.antiCurse || 'Not Set Up (default is off)'}\`\n`
      )
      .setFooter(message.author.tag, message.author.displayAvatarURL())
      .setTimestamp()

    message.channel.send({ embeds: [ConfigEmbed] })
  }
}
