const ownerid = ['852710585937952779'] /// ??? -> ['']? != ''????
const Discord = require('discord.js')

module.exports = {
  name: 'botservers',
  description: 'Check what Servers the bot is in!',
  permissions: ['SEND_MESSAGES'],

  run: async (client, message, args) => {
    if (message.author.id == ownerid) {
      if (!message.guild.me.permissions.has('GUILD_BANS')) {
        return message.channel.send('I Dont Have Permissions');
      }

      if (client.guilds.cache.size < 5) {
        const description =
          `Total Servers - ${client.guilds.cache.size}\n\n` +
          client.guilds.cache.sort((a, b) => b.memberCount - a.memberCount)
            .map(r => r)
            .map((r, i) => `__**${i + 1}**__ - **${r.name}** \n> *${r.memberCount}* Members\n> ID - *${r.id}*`)
            .slice(0, 5)
            .join('\n\n');

        const embed = new Discord.MessageEmbed()
          .setAuthor(
            message.author.tag,
            message.author.displayAvatarURL({ dynamic: true })
          )
          .setColor('GREEN')
          .setFooter(client.user.username)
          .setTitle('Bot Inv')
          // .setURL('')
          .setDescription(description);

        return message.channel.send({ embeds: [embed] });
      }

      let i0 = 0;
      let i1 = 5;
      let page = 1;

      let description =
        `Total Servers - ${client.guilds.cache.size}\n\n` +
        client.guilds.cache
          .sort((a, b) => b.memberCount - a.memberCount)
          .map(r => r)
          .map((r, i) => `__**${i + 1}**__ - **${r.name}** \n> *${r.memberCount}* Members\n> ID - *${r.id}*`)
          .slice(0, 5)
          .join('\n\n');

      const embed = new Discord.MessageEmbed()
        .setAuthor(
          message.author.tag,
          message.author.displayAvatarURL({ dynamic: true })
        )
        .setColor('GREEN')
        .setFooter(client.user.username)
        .setTitle(`Page - ${page}/${Math.ceil(client.guilds.cache.size / 5)}`)
        .setDescription(description);

      const msg = await message.channel.send({ embeds: [embed] });

      await msg.react('⬅');
      await msg.react('❌');
      await msg.react('➡');

      const collector = msg.createReactionCollector(
        (reaction, user) => user.id === message.author.id
      );

      collector.on('collect', async (reaction, user) => {
        if (user.id === '840317210379812875') return ///////// ???????????
        if (reaction._emoji.name === '⬅') {
          i0 = i0 - 5;
          i1 = i1 - 5;
          page = page - 1;

          if (i0 + 1 < 0) {
            console.log(i0); // ???
            return;
          }
          if (!i0 || !i1) { /// ???? Bro fix that shit!
            console.log('here'); // ???
            return;
          }

          description =
            `Total Servers - ${client.guilds.cache.size}\n\n` +
            client.guilds.cache
              .sort((a, b) => b.memberCount - a.memberCount)
              .map(r => r)
              .map(
                (r, i) => `__**${i + 1}**__ - **${r.name}** \n> *${r.memberCount}* Members\n> ID - *${r.id}*`
              )
              .slice(i0, i1)
              .join('\n');

          embed.setTitle(
            `Page - ${page}/${Math.round(client.guilds.cache.size / 5 + 1)}`
          ).setDescription(description);

          msg.edit({ embeds: [embed] });
        }

        if (reaction._emoji.name === '➡') {
          i0 = i0 + 5;
          i1 = i1 + 5;
          page = page + 1;

          if (i1 > client.guilds.cache.size + 5) {
            return msg.delete();
          }
          if (!i0 || !i1) {
            return msg.delete();
          }

          description =
            `Total Servers - ${client.guilds.cache.size}\n\n` +
            client.guilds.cache
              .sort((a, b) => b.memberCount - a.memberCount)
              .map(r => r)
              .map((r, i) => `__**${i + 1}**__ - **${r.name}** \n> *${r.memberCount}* Members\n> ID - *${r.id}*`)
              .slice(i0, i1)
              .join('\n');

          embed.setTitle(`Page - ${page}/${Math.round(client.guilds.cache.size / 5 + 1)}`).setDescription(description);

          msg.edit({ embeds: [embed] });
        }

        if (reaction._emoji.name === '❌') {
          return msg.delete();
        }

        await reaction.users.remove(message.author.id);
      })
    } else {
      // ??????????????????????????????????????????????????????????????????? Are you okay?
    }
  }
}
