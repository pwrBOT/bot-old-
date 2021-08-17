const client = require('../index')
const Discord = require('discord.js')
const guildSchema = require('../models/guild')

client.on('interactionCreate', async (interaction) => {
  // Slash Command Handling
  if (interaction.isCommand()) {
    await interaction.deferReply()

    const guild = await guildSchema.findOne({ guildId: interaction.guild.id })

    // const getLanguage = guild.language

    // let language;
    // if (getLanguage) {
    //   language = getLanguage
    // } else language = 'en'

    const cmd = client.slashCommands.get(interaction.commandName)
    if (!cmd) { return }

    if (!cmd.userperm) console.log(`${cmd.name} doesnt have a User Perm set up!`)
    if (!cmd.botperm) console.log(`${cmd.name} doesnt have a Bot Perm set up!`)

    if (cmd.userperms) {
      const userperm = interaction.member.permissions.has(cmd.userperms)
      if (!userperm) return interaction.followUp({ content: `You need \`${cmd.userperms || []}\` Permission(s)` })
    }
    if (cmd.botperms) {
      const botperm = interaction.guild.me.permissions.has(cmd.botperms)
      if (!botperm) return interaction.followUp({ content: `I need \`${cmd.botperms || []}\` Permission(s)` })
    }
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

    await cmd.run(client, interaction, args, Discord, guild)
  }
})
