const Discord = require('discord.js')
module.exports = {
  name: 'embed',
  aliases: ['e'],
  description: 'Send Custom Embed',
  category: 'utilities',

  run: async (client, MessageCreate, args) => {
    try {
      const filter = m => m.author.id == MessageCreate.author.id
      const options = {
        filter,
        max: 1
      }

      //= ==============================================================================================
      // Getting Started
      const embed = new Discord.MessageEmbed()
      MessageCreate.channel.send('Reply `skip` to skip question, Reply `cancel` to stop the command.')
      //= ==============================================================================================
      // Getting Title
      MessageCreate.channel.send('Type the title you want for the embed')
      const title = await MessageCreate.channel.awaitMessages(options)
      if (title.first().content.toLowerCase() == 'cancel') return MessageCreate.channel.send('Cancelled the command')
      if (title.first().content.toLowerCase() !== 'skip' && title.first().content.toLowerCase() !== 'cancel') embed.setTitle(title.first().content)

      //= ==============================================================================================
      // Getting Description
      MessageCreate.channel.send('Type the description you want for the embed')
      const Description = await MessageCreate.channel.awaitMessages(options)
      if (Description.first().content.toLowerCase() == 'cancel') return MessageCreate.channel.send('Cancelled the command')
      if (Description.first().content.toLowerCase() !== 'skip' && Description.first().content.toLowerCase() !== 'cancel') embed.setDescription(Description.first().content)

      //= ==============================================================================================
      // Getting Footer
      MessageCreate.channel.send('Type the footer you want for the embed')
      const Footer = await MessageCreate.channel.awaitMessages(options)
      if (Footer.first().content.toLowerCase() == 'cancel') return MessageCreate.channel.send('Cancelled the command')
      if (Footer.first().content.toLowerCase() !== 'skip' && Footer.first().content.toLowerCase() !== 'cancel') embed.setFooter(Footer.first().content)

      //= ==============================================================================================
      // Getting URL For The Title
      if (title.first().content.toLowerCase() !== 'skip' && title.first().content.toLowerCase() !== 'cancel') {
        MessageCreate.channel.send('Type the url you want for the title in embed')
        const URL = await MessageCreate.channel.awaitMessages(options)
        if (URL.first().content.toLowerCase() == 'cancel') return MessageCreate.channel.send('Cancelled the command')
        if (URL.first().content.toLowerCase() !== 'skip' && URL.first().content.toLowerCase() !== 'cancel') embed.setURL(URL.first().content)
      }

      //= ==============================================================================================
      // Getting Color
      MessageCreate.channel.send('Type the (hex color or color in all caps) that you want for the embed')
      const Color = await MessageCreate.channel.awaitMessages(options)
      if (Color.first().content.toLowerCase() == 'cancel') return MessageCreate.channel.send('Cancelled the command')
      if (Color.first().content.toLowerCase() !== 'skip' && Color.first().content.toLowerCase() !== 'cancel') embed.setColor(Color.first().content.toUpperCase() || '2f3136')

      //= ==============================================================================================
      // Getting Author Field
      MessageCreate.channel.send('Type what you want to be in the author field in the embed')
      const Author = await MessageCreate.channel.awaitMessages(options)
      if (Author.first().content.toLowerCase() == 'cancel') return MessageCreate.channel.send('Cancelled the command')
      if (Author.first().content.toLowerCase() !== 'skip' && Author.first().content.toLowerCase() !== 'cancel') embed.setAuthor(Author.first().content)

      //= ==============================================================================================
      // Getting TimeStamp
      MessageCreate.channel.send('Do you want any Timestamp (Time Now) ? Reply `yes` or `no`')
      const TimeStamp = await MessageCreate.channel.awaitMessages(options)
      if (TimeStamp.first().content.toLowerCase() == 'cancel') return MessageCreate.channel.send('Embed Generator Cancelled.')
      if (TimeStamp.first().content.toLowerCase() == 'yes') embed.setTimestamp()

      //= ==============================================================================================
      // Getting Channel To Send To
      MessageCreate.channel.send('Which channel do you want to send the embed ? Mention channel or specify Channel ID If not then you can just type anything to send it here')
      const Channel = await MessageCreate.channel.awaitMessages(options)
      const ch = await Channel.first().mentions.channels.first() || MessageCreate.guild.channels.cache.get(Channel.first())
      if (ch) return ch.send({ embeds: [embed] })
      MessageCreate.channel.send({ embeds: [embed] })
    } catch (error) {
      console.error(error)
    }
  }

}
