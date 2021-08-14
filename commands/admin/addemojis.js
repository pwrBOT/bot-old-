const Discord = require('discord.js')

module.exports = {
  name: 'addemoji',
  aliases: ['addemojis'],
  permissions: ['SEND_MESSAGES'],
  description: 'Add static and aminated emojis to the server.',
  cooldown: 20,

  run: async (client, message, args) => {
    if (!args.length) { return message.channel.send('Please specify some entojis to add to the server') }

    for (const emojis of args) {
      const getEmoji = Discord.Util.parseEmoji(emojis)

      if (getEmoji.id) {
        const emojiExt = getEmoji.animated ? '.gif' : '.png'
        const emojiURL = `https://cdn.discordapp.com/emojis/${getEmoji.id + emojiExt}`
        message.guild.emojis

          .create(emojiURL, getEmoji.name)
          .then((emoji) =>
            message.channel.send(`Successfully Added : ${emoji} (\`${emoji.name}\`) to the server!`)
          )
      }
    }
  }
}
