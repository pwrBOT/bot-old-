module.exports = {
  name: 'setlanguage',
  cooldown: 5,
  description: 'set the language for which the bot will reply in',
  permissions: ['ADMINISTRATOR'],

  run: async (client, MessageCreate, args, language, discord, guild) => {
    const iso = [
      'de', 'en'
    ]

    const iso2 = {
      eng: 'en', ger: 'de'
    }

    const map = {
      german: 'de',
      english: 'en'
    }

    const lang = args[0]

    if (!lang) return MessageCreate.channel.send('Input What Language Next Time')

    let langL = lang.toLowerCase()

    langL = map[langL] || iso2[langL] || langL

    // Make sure we have the correct name or throw
    if (!iso.includes(langL)) {
      return MessageCreate.channel.send(`The language "${lang}" is not apart of the avaiable languages sorry for the inconvenience`)
    }
    const guildConfig = await guild.findOne({ guildId: MessageCreate.guild.id })

    if (guildConfig) {
      await guild.findOneAndUpdate({ guildId: MessageCreate.guild.id }, {
        $set: {
          language: `${lang.toLowerCase()}`
        }
      })

      MessageCreate.channel.send(`${lang} has been set to your servers language!`)
    }
    if (!guildConfig) {
      const newGuild = await guild.create({
        guildId: MessageCreate.guild.id,
        language: `${lang.toLowerCase()}`
      })
      await newGuild.save()
      MessageCreate.channel.send(`${lang} has been set as your servers language!`)
    }
  }
}
