
module.exports = {
  name: 'filter',
  aliases: ['filters'],
  permissions: ['SEND_MESSAGES'],
  cooldown: 1,

  run: async (client, MessageCreate, args) => {
    const queue = client.distube.getQueue(MessageCreate)
    if (!queue) return MessageCreate.channel.send(`${client.emotes.error} | There is nothing in the queue right now!`)
    if (args[0] === 'off' && queue.filter) client.distube.setFilter(MessageCreate, queue.filter)
    else if (Object.keys(client.distube.filters).includes(args[0])) client.distube.setFilter(MessageCreate, args[0])
    else if (args[0]) return MessageCreate.channel.send(`${client.emotes.error} | Not a valid filter`)
    MessageCreate.channel.send(`Current Queue Filter: \`${queue.filter || 'Off'}\``)
  }
}
