const discord = require('discord.js');
const moment = require('moment')

module.exports = {
    name: 'bot',
    aliases: ['botinfo', 'info'],
    description: "Gives info on the bot!",
    permissions: ["SEND_MESSAGES"],
    cooldown: 30,
  run: async (client, MessageCreate, args) => {

        const botEmbed = new discord.MessageEmbed()
            .setColor('RED')
            .setTitle(`Bot's Info`)
            .setThumbnail(client.user.displayAvatarURL())
            .setDescription(`​\n**__General__**\n\n`
            
                + `🏷️|**Bots Tag:** \`${client.user.tag}\`\n`
                + `🆔|**Bots ID:** \`${client.user.id}\`\n`
                + `⌚️|**Bot Created At:** \`${moment(client.user.createdAt).fromNow()}\`\n`
                + `⌚️|**Uptime:** \`${duration(client.uptime)}\`\n\n\n`


                + `**__Stats__**\n\n`

                + `📁|**Servers:** \`${client.guilds.cache.size}\`\n`
                + `📁|**Channels:** \`${client.channels.cache.size}\`\n`
                + `📁|**Users:** \`${client.users.cache.size}\`\n`
                + `🤖|**Commands:** \`${client.commands.size}\`\n\n\n`


                + `**__Technical Stats__**\n\n`

                + `🏓|**API Latency:** \`${client.ws.ping}ms\`\n`
                + `👾|**Discord.js:** \`v${discord.version}\`\n`
                + `🤖|**Node:** \`${process.version}\`\n`
                + `🤖|**Ram Usage:** \`${(process.memoryUsage().heapTotal / 1024 / 1024).toFixed(2) + "MB"}\`\n`
            )
        return MessageCreate.channel.send({embeds: [botEmbed]})
    }
}

// Function For Bots Uptime

function duration(ms) {


    let days = Math.floor(ms / 86400000).toString();
    let hrs = Math.floor((ms / 3600000) % 24).toString();
    let min = Math.floor((ms / 60000) % 60).toString();
    let sec = Math.floor((ms / 1000) % 60).toString();

    return `${days} Day(s), ${hrs} Hour(s), ${min} Minute(s), ${sec} Second(s)`;
}