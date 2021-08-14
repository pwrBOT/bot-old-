module.exports = {
  name: 'welcomechannel',
  cooldown: 5,
  description: 'Sets the channel where new members get logged/welcomed',
  permissions: ['MANAGE_CHANNELS'],

  run: async (client, MessageCreate, args, language, discord, guild) => {
    const welcomeChannel = MessageCreate.mentions.channels.first() || MessageCreate.guild.channels.cache.get(args[0])

    if (!welcomeChannel) return MessageCreate.channel.send('Please specify a valid channel to set as welcome channel')

    const guildConfig = await guild.findOne({ guildId: MessageCreate.guild.id })

    if (guildConfig) {
      await guild.findOneAndUpdate({ guildId: MessageCreate.guild.id }, {
        $set: {
          welcomeChannel: `${welcomeChannel.id}`
        }
      })

      MessageCreate.channel.send(`Your servers welcome channel has been set to ${welcomeChannel}`)
    }
    if (!guildConfig) {
      const newGuild = await guild.create({
        guildId: MessageCreate.guild.id,
        welcomeChannel: `${welcomeChannel.id}`
      })
      await newGuild.save()
      MessageCreate.channel.send(`Your servers welcome channel has been set to ${welcomeChannel}`)
    }
  }
}
