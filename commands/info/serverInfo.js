const { MessageEmbed } = require('discord.js')
const moment = require('moment')

module.exports = {
    name: 'serverinfo',
    aliases: ['server', 'guildinfo'],
    description: 'Gives info about the server',
    cooldown: 60,

    run: async (client, message, args) => {
        const vanityCode = message.guild.vanityURLCode
        let vanityInvite = `https://discord.gg/${vanityCode}`
        if (vanityCode === null) vanityInvite = 'No Custom URL'
        const roles = message.guild.roles.cache.filter(r => r.id !== message.guild.id).map(role => role.toString())
        const embed = new MessageEmbed()
            .setTimestamp()
            .setTitle('**Server Information**')
            .setColor(message.guild.me.displayHexColor)
            .setThumbnail(message.guild.iconURL({ dynamic: true }))
            .setDescription('__***GENERAL***__\n' +
                `<:8917blurpleticket:874505961010765854> | **Server Name:** ${message.guild.name}\n` +
                `<:cal:876729965297692672> | **Created At:** ${moment(message.guild.createdTimestamp).format('LLL')} | \`${moment(message.guild.createdTimestamp).fromNow()}\`\n` +
                `<:8512blurplelink:874505960427773974> | **Vanity Link:** ${vanityInvite}\n` +
                `<:ID:876724786045255680> | **Server ID:** ${message.guild.id}\n` +
                `<:ID:876724786045255680> | **Owner ID:** ${(await message.guild.ownerId)}\n` +
                `<:9023blurpleemployee:874505961002377217> | **Owner Name:** ${(await message.guild.fetchOwner()).user}\n\n` +

                '__***MEMBERS***__\n' +
                `<:8263blurplemembers:874505960721375312> | **Member Count:** ${message.guild.memberCount.toString()}\n` +
                `<:3475blurpleintegration:874505959769276516> | **Bot Count:** ${message.guild.members.cache.filter(member => member.user.bot).size.toString()}\n\n` +

                '__***EMOJIS***__\n' +
                `🔥 | **Emoji Count:** ${message.guild.emojis.cache.size.toString()}\n` +
                `<a:Fire_7:874507244077731901> | **Animated Emoji Count:** ${message.guild.emojis.cache.filter(emoji => emoji.animated).size.toString()}\n\n` +

                '__***CHANNELS***__\n' +
                `<:5702blurpletextchannel:874505959920242698> | **Text Channel Count:** ${message.guild.channels.cache.filter(channel => channel.type === 'GUILD_TEXT').size.toString()}\n` +
                `<:3527blurplevoicechannel:874505959958007878> | **Voice Channel Count:** ${message.guild.channels.cache.filter(channel => channel.type === 'GUILD_VOICE').size.toString()}\n\n` +

                '__***BOOSTS/VERIFICATION***__\n' +
                `<:signal:876720806120542219> | **Boost Level:** ${message.guild.premiumTier.toString()}\n` +
                `<:NitroBoost:874508504612896808> | **Total Boosts:** ${message.guild.premiumSubscriptionCount.toString()}\n` +
                `<:3446blurplecertifiedmoderator:874505959479848991> | **Verification Level:** ${message.guild.verificationLevel.toString()}\n\n` +

                '__***ROLES***__\n' +
                `<:role:876918711120986223> | **Role Count:** ${message.guild.roles.cache.size.toString()}\n` +
                `<:2047blurplelibrary:874505959190442035> | **All Roles:** \n\n${roles.length < 15 ? roles.join('|') : roles.length > 15 ? `${roles.slice(0, 15).join(' | ')} | \`+ ${roles.length - 15} roles...\`` : 'None'}`)
        message.channel.send({ embeds: [embed] })
    }
}