const userProfile = require('../../models/user')
const Discord = require('discord.js')

module.exports = {
    name: 'balance',
    aliases: ['bal', 'bl'],
    permissions: [],
    cooldown: 5,
    description: 'Check the users balance',

    run: async (client, message, args) => {
        const user = message.mentions.members.first() || message.guild.members.cache.get(args[0]) || message.guild.members.cache.get(message.author.id)

        const userData = await userProfile.findOne({ guildId: message.guild.id, userId: user.user.id })
        if (!userData) {
            const profile = await userProfile.create({
                userId: user.user.id,
                guildId: message.guild.id,
                currency: {
                coins: 1000,
                bank: 0,
                streak: 0,
                }
            })
            return profile.save()
        }

        const bal = new Discord.MessageEmbed()
            .setColor('#ffc820')
            .setThumbnail('https://cdn.discordapp.com/attachments/874189907017498665/875810796284825610/powercoin.png')
            .setAuthor(`${user.user.tag}'s Balance`, user.user.displayAvatarURL({ dynamic: true }))
            .setDescription(`**Wallet:** ${userData.currency.coins}　　**Bank:** ${userData.currency.bank}\n\n**Total PowerCoins:** ${Number(userData.currency.coins) + Number(userData.currency.bank)}`)

        if (user.user.id === message.author.id) {
            bal.setTimestamp()
        } else bal.setFooter(`Requested By: ${message.author.tag}`)

        message.channel.send({ embeds: [bal] })
    }
}