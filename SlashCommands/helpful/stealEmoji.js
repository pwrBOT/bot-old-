const Discord = require('discord.js')
module.exports = {
  name: 'addemoji',
  description: 'serverinfo command',
  options: [{ name: 'emoji', type: 'STRING', description: 'What Emoji', required: false }],
  /**
     * @param {Client} client
     * @param {CommandInteraction} interaction
     * @param {String[]} args
     */
  run: async (client, interaction, args) => {
    for (const emojis of args) {
      const getEmoji = Discord.Util.parseEmoji(emojis)

      if (getEmoji.id) {
        try {
          const emojiExt = getEmoji.animated ? '.gif' : '.png'
          const emojiURL = `https://cdn.discordapp.com/emojis/${getEmoji.id + emojiExt}`

          await interaction.guild.emojis.create(emojiURL, getEmoji.name)

          const emoji = await interaction.guild.emojis.cache.find(e => e.name === getEmoji.name)
          interaction.channel.send({ content: `​\n__***Successfully Added:***__ \n> **Emoji:** ${emoji}\n> **Name:** \`${emoji.name}\`\n> **Id:** \`${emoji.id}\` to the server!` })
        } catch (error) {
          console.log(error)
          interaction.reply({ content: `ERROR!\n\`\`\`${error}\`\`\``, ephemeral: true })
        }
      }
    }
  }
}
