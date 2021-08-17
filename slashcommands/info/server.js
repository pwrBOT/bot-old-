const { CommandInteraction, Client, MessageEmbed } = require('discord.js')
const moment = require('moment')

module.exports = {
  name: 'serverinfo',
  description: 'serverinfo command',
  /**
     * @param {Client} client
     * @param {CommandInteraction} interaction
     * @param {String[]} args
     */
  run: async (client, interaction, args) => {
    const vanityCode = interaction.guild.vanityURLCode
    let vanityInvite = `https://discord.gg/${vanityCode}`
    if (vanityCode === null) vanityInvite = 'No Custom URL'
    const roles = interaction.guild.roles.cache.filter(r => r.id !== interaction.guild.id).map(role => role.toString())
    const embed = new MessageEmbed()
      .setTimestamp()
      .setTitle('**Server Information**')
      .setColor(interaction.guild.me.displayHexColor)
      .setThumbnail(interaction.guild.iconURL({ dynamic: true }))
      .setDescription('__***GENERAL***__\n' +
                `<:8917blurpleticket:874505961010765854> | **Server Name:** ${interaction.guild.name}\n` +
                `📅 | **Created At:** ${moment(interaction.guild.createdTimestamp).format('LLL')} | \`${moment(interaction.guild.createdTimestamp).fromNow()}\`\n` +
                `<:8512blurplelink:874505960427773974> | **Vanity Link:** ${vanityInvite}\n` +
                `🆔 | **Server ID:** ${interaction.guild.id}\n` +
                `🆔 | **Owner ID:** ${(await interaction.guild.ownerId)}\n` +
                `<:9023blurpleemployee:874505961002377217> | **Owner Name:** ${(await interaction.guild.fetchOwner()).user}\n\n` +

                '__***MEMBERS***__\n' +
                `<:8263blurplemembers:874505960721375312> | **Member Count:** ${interaction.guild.memberCount.toString()}\n` +
                `<:3475blurpleintegration:874505959769276516> | **Bot Count:** ${interaction.guild.members.cache.filter(member => member.user.bot).size.toString()}\n\n` +

                '__***EMOJIS***__\n' +
                `🔥 | **Emoji Count:** ${interaction.guild.emojis.cache.size.toString()}\n` +
                `<a:Fire_7:874507244077731901> | **Animated Emoji Count:** ${interaction.guild.emojis.cache.filter(emoji => emoji.animated).size.toString()}\n\n` +

                '__***CHANNELS***__\n' +
                `<:5702blurpletextchannel:874505959920242698> | **Text Channel Count:** ${interaction.guild.channels.cache.filter(channel => channel.type === 'GUILD_TEXT').size.toString()}\n` +
                `<:3527blurplevoicechannel:874505959958007878> | **Voice Channel Count:** ${interaction.guild.channels.cache.filter(channel => channel.type === 'GUILD_VOICE').size.toString()}\n\n` +

                '__***BOOSTS/VERIFICATION***__\n' +
                `📶 | **Boost Level:** ${interaction.guild.premiumTier.toString()}\n` +
                `<:NitroBoost:874508504612896808> | **Total Boosts:** ${interaction.guild.premiumSubscriptionCount.toString()}\n` +
                `<:3446blurplecertifiedmoderator:874505959479848991> | **Verification Level:** ${interaction.guild.verificationLevel.toString()}\n\n` +

                '__***ROLES***__\n' +
                `👔 | **Role Count:** ${interaction.guild.roles.cache.size.toString()}\n` +
                `<:2047blurplelibrary:874505959190442035> | **All Roles:** \n\n${roles.length < 15 ? roles.join('|') : roles.length > 15 ? `${roles.slice(0, 15).join(' | ')} | \`+ ${roles.length - 15} roles...\`` : 'None'}`)
    interaction.editReply({ embeds: [embed] })
  }
}
