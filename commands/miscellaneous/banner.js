require('dotenv').config()
const Fetch = require('node-fetch')
const { MessageEmbed } = require('discord.js')

module.exports = {
  name: 'banner',
  category: '',
  description: '',
  permissions: ['SEND_MESSAGES', 'VIEW_CHANNEL', 'EMBED_LINKS'],
  cooldown: 5,

  run: async (client, message, args) => {
    const user = client.users.cache.get(message.mentions.members.first().id) || client.users.cache.get(args[0]) || message.author;

    const uid = user.id;

    const response = Fetch(`https://discord.com/api/v8/users/${uid}`, {
      method: 'GET',
      headers: {
        Authorization: `Bot ${process.env.token}`
      }
    });

    let receive = '';
    let banner = 'https://cdn.discordapp.com/attachments/829722741288337428/834016013678673950/banner_invisible.gif';

    response.then(a => {
      if (a.status !== 404) {
        a.json().then(data => {
          receive = data.banner

          if (receive !== null) {
            const response2 = Fetch(`https://cdn.discordapp.com/banners/${uid}/${receive}.gif`, {
              method: 'GET',
              headers: {
                Authorization: `Bot ${process.env.token}`
              }
            });
            let statut = '';
            response2.then(b => {
              statut = b.status; // ???? statut

              banner = `https://cdn.discordapp.com/banners/${uid}/${receive}.gif?size=1024`
              if (statut === 415) {
                banner = `https://cdn.discordapp.com/banners/${uid}/${receive}.png?size=1024`
              }
            });
          }
        });
      }
    });

    setTimeout(() => {
      const embed = new MessageEmbed()
        .setColor('BLACK')
        .setAuthor(`${user.tag}'s Banner:`)
        .setImage(banner);

      message.channel.send({ embeds: [embed] });
    }, 1000);
  }
}
