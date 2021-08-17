const user = require('../../models/user')
require('dotenv').config()
const Discord = require('discord.js')
module.exports = {
    name: 'daily',
    aliases: ['dailycoins'],
    permissions: [],
    cooldown: 86400,
    description: 'Collect your daily 1000 coins!',

    run: async (client, message, args) => {
        const userData = await user.findOne({ userId: message.author.id, guildId: message.guild.id })
        if(!userData) return;
        if (userData.currency.streak <= 0 || userData.currency.streak == null || userData.currency.streak == undefined) {
            const dailyCoins = 1000
            await user.findOneAndUpdate({ userId: message.author.id, guildId: message.guild.id }, {
                  $inc: {
                        coins: Number(dailyCoins),
                        streak: 1,
                    }
            })

            const dailyOneEmbed = new Discord.MessageEmbed()
                .setAuthor('Please Wait 1 Day Before Using This Command Again', client.user.displayAvatarURL({ dynamic: true }))
                .setTitle('Daily Coins')
                .setDescription(`**Member:** ${message.author.tag}\n**Amount:** ${dailyCoins}\n\n**Wallet:** ${userData.currency.coins}\n**Bank:** ${userData.currency.bank}`)
                .setFooter(`Streak: ${userData.currency.streak}`, message.author.displayAvatarURL({ dynamic: true }))
            return message.channel.send({ embeds: [dailyOneEmbed] })
        } else {
            const streak = Number(userData.currency.streak) * 105
            const dailyCoins = (1000 + Number(streak))
            await user.findOneAndUpdate({ userId: message.author.id, guildId: message.guild.id }, {
                  $inc: {
                        coins: Number(dailyCoins),
                        streak: 1,
                    }
            })

            const dailyTwoEmbed = new Discord.MessageEmbed()
                .setAuthor('Please Wait 1 Day Before Using This Command Again', client.user.displayAvatarURL({ dynamic: true }))
                .setTitle('Daily Coins')
                .setDescription(`**Member:** ${message.author.tag}\n**Amount:** ${dailyCoins}\n\n**Wallet:** ${userData.currency.coins}\n**Bank:** ${userData.currency.bank}`)
                .setFooter(`Streak: ${userData.currency.streak} (${1000} + ${Number(streak)}`, message.author.displayAvatarURL({ dynamic: true }))
            return message.channel.send({ embeds: [dailyTwoEmbed] })
        }
    }
}