module.exports = {
  name: 'prefix',
  aliases: ['filters'],
  permissions: ['SEND_MESSAGES'],
  cooldown: 1,

  run: async (client, MessageCreate, args, language, discord, guild) => {
    const prefix = args[0]
    if (!prefix) return MessageCreate.channel.send('Provide a prefix!')

    const guildConfig = await guild.findOne({ guildId: MessageCreate.guild.id })

    if (guildConfig) {
      await guild.findOneAndUpdate({ guildId: MessageCreate.guild.id }, {
        $set: {
          prefix: `${prefix}`
        }
      })

      MessageCreate.channel.send(`Prefix has been set to **${prefix}**`)
    }
    if (!guildConfig) {
      const newGuild = await guild.create({
        guildId: MessageCreate.guild.id,
        prefix: `${prefix}`
      })
      await newGuild.save()
      MessageCreate.channel.send(`Prefix has been set to **${prefix}**`)
    }
  }
}
