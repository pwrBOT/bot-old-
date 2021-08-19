const userProfile = require('../../models/user')
const Discord = require('discord.js')

module.exports = {
  name: 'deposit',
  aliases: ['dep'],
  permissions: [],
  cooldown: 3,
  description: 'Deposit coins from your wallet to your bank',

  run: async (client, message, args) => {
    // Checks there amount and if its Not there / Not a whole number then return
    const amount = args[0] // <-- Rename this this????
    if (!amount) return message.channel.send('You must provide an amount that you want to deposit!')
    if (amount % 1 !== 0 || amount <= 0) return message.channel.send('Deposit amount must be a whole number')

    // Check if user is trying to deposit more than they actually have
    const user = await userProfile.findOne({ guildId: message.guild.id, userId: message.author.id })
    if (user.coins < amount) return message.channel.send(`You can only deposit whats in your wallet so the max you can deposit at the moment is <:powercoin:875813499580850228>${user.coins} coins`)

    await userProfile.findOneAndUpdate({ guildId: message.guild.id, userId: message.author.id }, {
      $inc: {
        coins: -Number(amount), // It should never be possible to do -msg cuz msg sound like a message and is a string? xD ???? Better or what should i do
        bank: Number(amount)
      }
    })

    const depositEmbed = new Discord.MessageEmbed()
      .setTitle('Successfully Deposited')
      .setColor('#ffc820')
      .setThumbnail('https://cdn.discordapp.com/attachments/874189907017498665/875810796284825610/powercoin.png')
      .setDescription(`**Amount** - ${amount}\n**Member** - ${message.author.tag}`)
      .setTimestamp()

    return message.channel.send({ embeds: [depositEmbed] })
  }
}
