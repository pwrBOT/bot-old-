module.exports = {
  name: 'play',
  aliases: ['p'],
  permissions: ['SEND_MESSAGES'],
  cooldown: 1,

  run: async (client, message, args) => {
    const string = args.join(' ');
    if (!string) return message.channel.send(`${client.emotes.error} | Please enter a song url or query to search.`);

    try {
      client.distube.play(message, string);
    } catch (e) {
      console.log(e);
    }
  }
}
