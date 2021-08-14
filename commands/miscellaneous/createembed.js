const Discord = require('discord.js')

module.exports = {
  name: 'embed',
  aliases: ['e'],
  description: 'Send Custom Embed',
  category: 'utilities',

  run: async (client, message, args) => {
    try {
      const filter = m => m.author.id == message.author.id;
      const options = {
        filter,
        max: 1
      };

      //= ==============================================================================================
      // Getting Started
      const embed = new Discord.MessageEmbed();
      message.channel.send('Reply `skip` to skip question, Reply `cancel` to stop the command.');
      //= ==============================================================================================
      // Getting Title
      message.channel.send('Type the title you want for the embed');
      const title = await message.channel.awaitMessages(options);
      if (title.first().content.toLowerCase() == 'cancel') return message.channel.send('Cancelled the command');
      if (title.first().content.toLowerCase() !== 'skip' && title.first().content.toLowerCase() !== 'cancel') embed.setTitle(title.first().content);

      //= ==============================================================================================
      // Getting Description
      message.channel.send('Type the description you want for the embed');
      const description = await message.channel.awaitMessages(options);
      if (description.first().content.toLowerCase() == 'cancel') return message.channel.send('Cancelled the command');
      if (description.first().content.toLowerCase() !== 'skip' && description.first().content.toLowerCase() !== 'cancel') embed.setDescription(description.first().content);

      //= ==============================================================================================
      // Getting Footer
      message.channel.send('Type the footer you want for the embed');
      const Footer = await message.channel.awaitMessages(options);
      if (Footer.first().content.toLowerCase() == 'cancel') return message.channel.send('Cancelled the command');
      if (Footer.first().content.toLowerCase() !== 'skip' && Footer.first().content.toLowerCase() !== 'cancel') embed.setFooter(Footer.first().content);

      //= ==============================================================================================
      // Getting URL For The Title
      if (title.first().content.toLowerCase() !== 'skip' && title.first().content.toLowerCase() !== 'cancel') {
        message.channel.send('Type the url you want for the title in embed');
        const url = await message.channel.awaitMessages(options);
        if (url.first().content.toLowerCase() == 'cancel') return message.channel.send('Cancelled the command');
        if (url.first().content.toLowerCase() !== 'skip' && url.first().content.toLowerCase() !== 'cancel') embed.setURL(url.first().content);
      }

      //= ==============================================================================================
      // Getting Color
      message.channel.send('Type the (hex color or color in all caps) that you want for the embed');
      const color = await message.channel.awaitMessages(options);
      if (color.first().content.toLowerCase() == 'cancel') return message.channel.send('Cancelled the command');
      if (color.first().content.toLowerCase() !== 'skip' && color.first().content.toLowerCase() !== 'cancel') embed.setColor(color.first().content.toUpperCase() || '2f3136');

      //= ==============================================================================================
      // Getting Author Field
      message.channel.send('Type what you want to be in the author field in the embed');
      const author = await message.channel.awaitMessages(options);
      if (author.first().content.toLowerCase() == 'cancel') return message.channel.send('Cancelled the command');
      if (author.first().content.toLowerCase() !== 'skip' && author.first().content.toLowerCase() !== 'cancel') embed.setAuthor(author.first().content);

      //= ==============================================================================================
      // Getting Timestamp
      message.channel.send('Do you want any Timestamp (Time Now) ? Reply `yes` or `no`');
      const timestamp = await message.channel.awaitMessages(options);
      if (timestamp.first().content.toLowerCase() == 'cancel') return message.channel.send('Embed Generator Cancelled.');
      if (timestamp.first().content.toLowerCase() == 'yes') embed.setTimestamp();

      //= ==============================================================================================
      // Getting Channel To Send To
      message.channel.send('Which channel do you want to send the embed ? Mention channel or specify Channel ID If not then you can just type anything to send it here');
      const channel = await message.channel.awaitMessages(options);
      const ch = await channel.first().mentions.channels.first() || message.guild.channels.cache.get(channel.first());
      if (ch) return ch.send({ embeds: [embed] });
      message.channel.send({ embeds: [embed] });
    } catch (error) {
      console.error(error);
    }
  }
}
