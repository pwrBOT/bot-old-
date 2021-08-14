const client = require('../index')
const Discord = require('discord.js')
const discord = require('discord.js')
const translate = require('translate')

client.on('interactionCreate', async (interaction) => {
  // Slash Command Handling
  if (interaction.isCommand()) {
    await interaction.deferReply()

    // const getLanguage = await db.get(`language_${message.guild.id}`)
    // const languageCheck = await db.get(`language_${message.guild.id}`)
    // let language

    // if (languageCheck) {
    //   language = getLanguage
    // } else language = 'en'

    const cmd = client.slashCommands.get(interaction.commandName)
    if (!cmd) { return }

    const args = []

    for (const option of interaction.options.data) {
      if (option.type === 'SUB_COMMAND') {
        if (option.name) args.push(option.name)
        option.options?.forEach((x) => {
          if (x.value) args.push(x.value)
        })
      } else if (option.value) args.push(option.value)
    }
    interaction.member = interaction.guild.members.cache.get(interaction.user.id)

    await cmd.run(client, interaction, args, translate, discord)
  }
})
