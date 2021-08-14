module.exports = {
  name: 'repeat',
  aliases: ['loop', 'rp'],
  permissions: ['SEND_MESSAGES'],
  cooldown: 1,

  run: async (client, MessageCreate, args) => {
    const queue = client.distube.getQueue(MessageCreate)
    if (!queue) return MessageCreate.channel.send(`${client.emotes.error} | There is nothing playing!`)
    let mode = null
    switch (args[0]) {
      case 'off':
        mode = 0
        break
      case 'song':
        mode = 1
        break
      case 'queue':
        mode = 2
        break
    }
    mode = client.distube.setRepeatMode(MessageCreate, mode)
    mode = mode ? mode === 2 ? 'Repeat queue' : 'Repeat song' : 'Off'
    MessageCreate.channel.send(`${client.emotes.repeat} | Set repeat mode to \`${mode}\``)
  }
}
