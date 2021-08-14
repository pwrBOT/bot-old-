module.exports = {
  name: 'goodbyechannel',
  cooldown: 5,
  description: 'Sets the channel where new members get logged/welcomed',
  permissions: ['MANAGE_CHANNELS'],

  run: async (client, message, args, language, discord, guild) => {
    const goodbyeChannel = message.mentions.channels.first() || message.guild.channels.cache.get(args[0])

    if (!goodbyeChannel) return message.channel.send('Please specify a valid channel to set as welcome channel')

    const guildConfig = await guild.findOne({ guildId: message.guild.id })

    if (guildConfig) {
      await guild.findOneAndUpdate({ guildId: message.guild.id }, {
        $set: {
          goodbyeChannel: `${goodbyeChannel.id}`
        }
      })

      message.channel.send(`Your servers welcome channel has been set to ${goodbyeChannel}`)
    }
    if (!guildConfig) {
      const newGuild = await guild.create({
        guildId: message.guild.id,
        goodbyeChannel: `${goodbyeChannel.id}`
      })
      await newGuild.save()
      message.channel.send(`Your servers welcome channel has been set to ${goodbyeChannel}`)
    }
  }
}
