const { MessageEmbed } = require('discord.js')
const quick = require('quick.db')
const discord = require('discord.js')
module.exports = {
  name: 'ping',
  aliases: ['pingit'],
  description: 'Gets the bot\'s ping',
  cooldown: 3600,
  permissions: ['SEND_MESSAGES'],

  run: async (client, MessageCreate, args) => {
    const ping = await getDBPingData()
    const messagePing = Date.now() // start before message sent
    const msg = await MessageCreate.channel.send('Loading...')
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
  }
}

async function getDBPingData () {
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
