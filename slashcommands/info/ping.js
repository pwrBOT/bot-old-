const { Client, CommandInteraction } = require('discord.js')
const quick = require('quick.db')
const discord = require('discord.js')
module.exports = {
  name: 'ping',
  description: 'Displays The Bots Pings',

  /**
     *
     * @param {Client} client
     * @param {CommandInteraction} interaction
     * @param {String[]} args
     */
  run: async (client, interaction, args) => {
    const ping = await getDBPing()
    const messagePing = Date.now() // start before message sent
    const msg = await interaction.editReply('Pinging...!')
    const endMessagePing = Date.now() - messagePing // end of message sent

    const embed = new discord.MessageEmbed() // build message embed
      .setDescription(
                `
        **Ping Data:**
        > Fetch ping: \`${ping.endGet}ms\`
        > Wright ping: \`${ping.endWright}ms\`
        > Avrage ping: \`${ping.avarage}ms\`
        > Message ping: \`${endMessagePing}ms\`
      `
      )
      .setColor('GREEN')
      .setTimestamp()

    msg.edit({
      content: 'Loaded',
      embeds: [embed]
    }) // edit message content

    async function getDBPing () {
      // get the fetch data ping
      const startGet = Date.now()
      await quick.get('QR=.')
      const endGet = Date.now() - startGet

      // get the wright data ping
      const startWright = Date.now()
      await quick.set('QR=.', Buffer.from(startWright.toString()).toString('base64'))
      const endWright = Date.now() - startWright

      // avrage ping time
      const avarage = (endGet + endWright) / 2
      try {

      } catch (error) { }
      return { endGet, endWright, avarage }
    }
  }
}
