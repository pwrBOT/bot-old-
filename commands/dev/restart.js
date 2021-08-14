const { MessageEmbed } = require('discord.js');
const branding = require('../../config.json').branding;
const { exec } = require('child_process');

module.exports = {
  name: 'restart',
  aliases: ['r'],
  description: 'Dev-Bot-Restart.',
  permissions: ['ADMINISTRATOR'],

  run: async (client, message) => {
    if (!message.member.permissions.has('ADMINISTRATOR')) return message.channel.send('You are no admin!');

    const embed = new MessageEmbed()
      .setTitle('⚠️ Bot-Restart')
      .setDescription(`User ${message.author} triggered a bot restart!`)
      .setFooter(`${branding}`)
      .setTimestamp()
      .setColor('RED');

    await message.channel.send({ embeds: [embed] });
    let timer = 5;
    var interval = setInterval(() => {
      if (timer == 0) {
        clearInterval(interval);
        message.channel.send('Restaaaaaaaart!');
        exec('forever restartall');
      } else {
        message.channel.send(String(timer));
        timer--;
      }
    }, 1000);
  }
}
