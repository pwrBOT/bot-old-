const { MessageEmbed } = require('discord.js');
require('dotenv').config();
const fetch = require('node-fetch');

module.exports = {
    name: "whois",
    aliases: ['userinfo', 'user'],
    permissions: ["SEND_MESSAGES"],
    cooldown: 30,

    run: async (client, message, args) => {
        let user = message.mentions.members.first() || message.guild.members.cache.get(args[0]) || message.member;

        let uid = user.user.id


        let response = fetch(`https://discord.com/api/v8/users/${uid}`, {
            method: 'GET',
            headers: {
                Authorization: `Bot ${process.env.token}` // Fit it to your config here
            }
        })

        let receive = ''
        let banner = 'https://cdn.discordapp.com/attachments/829722741288337428/834016013678673950/banner_invisible.gif'

        response.then(a => {
            if (a.status !== 404) {
                a.json().then(data => {
                    receive = data['banner']

                    if (receive !== null) {

                        let response2 = fetch(`https://cdn.discordapp.com/banners/${uid}/${receive}.gif`, {
                            method: 'GET',
                            headers: {
                                Authorization: `Bot ${process.env.token}` // Fit it to your config here
                            }
                        })
                        let statut = ''
                        response2.then(b => {
                            statut = b.status

                            banner = `https://cdn.discordapp.com/banners/${uid}/${receive}.gif?size=1024`
                            if (statut === 415) {
                                banner = `https://cdn.discordapp.com/banners/${uid}/${receive}.png?size=1024`
                            }

                        })
                    }
                })
            }
        })

        setTimeout(() => {
            const embed = new MessageEmbed()
                .setTitle(`${user.user.username} stats​`)
                .setColor(`${user.roles.highest.id === message.guild.id ? 'RANDOM' : user.roles.highest.hexColor}`)
                .setThumbnail(user.user.displayAvatarURL({ dynamic: true }))
                .setImage(banner)
                .setDescription(`**__User__**\n\n`

                    + `**Tag:**   ${user.user.tag}\n`
                    + `**Name:**   ${user.user.username}\n`
                    + `**Discriminator:** #${user.user.discriminator}\n`
                    + `**ID:**   ${user.user.id}\n`
                    + `**Avatar link:** [Click Here](${user.user.displayAvatarURL()})\n`
                    + `**Creation Date:**   ${user.user.createdAt.toLocaleDateString("en-us")}\n\n\n`

                    + `**__Member__**\n\n`

                    + `**Highest Role:**   ${user.roles.highest.id === message.guild.id ? 'None' : `<@&${user.roles.highest.id}>`}\n`
                    + `**Joined Date:**   ${user.joinedAt.toLocaleDateString("en-us")}\n`
                    + `**Nickname:**   ${user.displayName}\n`
                    + `**User Roles:**   ${user.roles.cache.map(role => role.toString()).join(", ")}\n`
                    + `**Users Banner:**`)

            message.channel.send({ embeds: [embed] })
        }, 1000)
    }
}