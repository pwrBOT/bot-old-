
module.exports = {
  name: 'test',
  aliases: [''],
  description: 'for testing',

  run: async (client, MessageCreate, args, lang) => {
    MessageCreate.channel.send(``)
  }

}
