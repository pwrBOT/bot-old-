module.exports = {
  name: 'levelchannel',
  cooldown: 5,
  description: 'setup the channel where the bot logs when people level up',
  permissions: ['MANAGE_CHANNELS'],

  run: async (client, MessageCreate, args, language, discord, guild) => {
    const levelChannel = MessageCreate.mentions.channels.first() || MessageCreate.guild.channels.cache.get(args[0])

    if (!levelChannel) return MessageCreate.channel.send('Please specify a valid channel to set up as your level channel')

    const guildConfig = await guild.findOne({ guildId: MessageCreate.guild.id })

    if (guildConfig) {
      await guild.findOneAndUpdate({ guildId: MessageCreate.guild.id }, {
        $set: {
          levelChannel: `${levelChannel.id}`
        }
      })

      MessageCreate.channel.send(`${levelChannel} has been set to your servers level channel!`)
    }
    if (!guildConfig) {
      const newGuild = await guild.create({
        guildId: MessageCreate.guild.id,
        levelChannel: `${levelChannel.id}`
      })
      await newGuild.save()
      MessageCreate.channel.send(`${levelChannel} has been set to your servers level channel!`)
    }
  }
}
