const global = require('../../models/guild')
const Discord = require('discord.js')
const user = require('../../models/user')
module.exports = {
  name: 'buyticket',
  aliases: ['buyin', 'buylottery', 'lotteryticket'],
  permissions: [],
  cooldown: 60,
  description: 'Buy into the lottery for 500 coins per ticket!',

  run: async (client, message, args) => {
    const amount = args[0]
    if (!amount) {
      await global.findOne({ guildId: message.guild.id }, async (err, globalData) => {
        // Price for a lottery ticket
        const price = 500

        // Check if user has enough money
        await user.findOne({ userId: message.author.id, guildId: message.guild.id }, async (err, userData) => {
          if (price > userData.coins) return message.channel.send('You dont have enough coins in your wallet! You can withdraw from your bank with the withdraw command!')

          await user.findOneAndUpdate({ userId: message.author.id, guildId: message.guild.id }, {
            $inc: {
              coins: -price,
              lotteryTickets: 1
            }
          })

          await global.findOneAndUpdate({ guildId: message.guild.id }, {
            $inc: {
              pot: 500,
              tickets: 1
            },
            $push: {
              members: message.author.id
            }
          })
          const ticketEmbed = new Discord.MessageEmbed()
            .setAuthor(`Lottery Prize (Coins): ${globalData.pot + 500}`, client.user.displayAvatarURL({ dynamic: true }))
            .setTitle('Successfully Bought 1 Ticket')
            .setColor('GREEN')
            .setDescription(`**Member:** ${message.author.tag}\n**Amount Bought:** 1\n\n**Amount Of Tickets You have:** ${userData.lotteryTickets + 1}\n**Coins:** ${(Number(userData.bank) + Number(userData.coins)) - 500}`)
            .setFooter(`Lottery Entries (everyone): ${(Number(globalData.tickets) + 1)}`)
          return message.channel.send({ embeds: [ticketEmbed] })
        })
      })
    } else {
      if (amount % 1 != 0 || amount <= 0) return message.channel.send('Ticket Amount Must Be A Whole Number')

      await global.findOne({ guildId: message.guild.id }, async (err, globalData) => {
        // Price for a lottery ticket
        const price = (500 * amount)

        // Check if user has enough money
        await user.findOne({ userId: message.author.id, guildId: message.guild.id }, async (err, userData) => {
          if (price > userData.coins) return message.channel.send('You dont have enough coins in your wallet! You can withdraw from your bank with the withdraw command!')

          await user.findOneAndUpdate({ userId: message.author.id, guildId: message.guild.id }, {
            $inc: {
              coins: -price,
              lotteryTickets: amount
            }
          })

          await global.findOneAndUpdate({ guildId: message.guild.id }, {
            $inc: {
              pot: price,
              tickets: amount
            },
            $push: {
              members: message.author.id
            }
          })
          const ticketEmbed = new Discord.MessageEmbed()
            .setAuthor(`Lottery Prize (Coins): ${globalData.pot + price}`, client.user.displayAvatarURL({ dynamic: true }))
            .setTitle(`Successfully Bought ${amount} Ticket(s)`)
            .setColor('GREEN')
            .setDescription(`**Member:** ${message.author.tag}\n**Amount Bought:** ${amount}\n\n**Amount Of Tickets You have:** ${(Number(userData.lotteryTickets) + Number(amount)) * 1}\n**Coins:** ${(Number(userData.bank) + Number(userData.coins)) - Number(price)}`)
            .setFooter(`Lottery Entries (everyone): ${(Number(globalData.tickets) + Number(amount))}`)
          return message.channel.send({ embeds: [ticketEmbed] })
        })
      })
    }
  }
}
