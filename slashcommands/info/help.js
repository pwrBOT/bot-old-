const Discord = require('discord.js')

module.exports = {
  name: 'help',
  aliases: ['h'],
  description: 'Help Menu',

  run: async (client, interaction, args) => {
    const directories = [
      ...new Set(client.commands.map((cmd) => cmd.directory))
    ]

    const formatString = (string) =>
      `${string[0].toUpperCase()}${string.slice(1).toLowerCase()}`

    const categories = directories.map((dir) => {
      const getCommands = client.commands
        .filter((cmd) => cmd.directory === dir)
        .map((cmd) => {
          return {
            name: cmd.name || 'Not Named Yet',
            description: cmd.description || 'No Description Set'
          }
        })
      return {
        directory: formatString(dir),
        commands: getCommands
      }
    })

    const embed = new Discord.MessageEmbed()
      .setDescription('Please Choose a Category In The Dropdown Menu')

    const components = (state) => [
      new Discord.MessageActionRow()
        .addComponents(
          new Discord.MessageSelectMenu()
            .setCustomId('help-menu')
            .setPlaceholder('Please Select a Category')
            .setDisabled(state)
            .addOptions(
              categories.map((cmd) => {
                return {
                  label: cmd.directory,
                  value: cmd.directory.toLowerCase(),
                  description: `Commands From The ${cmd.directory} Category`
                }
              })
            )
        )
    ]

    const initialMessage = await interaction.editReply({
      embeds: [embed],
      components: components(false)
    })

    const collector = interaction.channel.createMessageComponentCollector({
      componentType: 'SELECT_MENU'
    })

    collector.on('collect', (interaction) => {
      const [directory] = interaction.values
      const category = categories.find(x => x.directory.toLowerCase() === directory)

      const categoryEmbed = new Discord.MessageEmbed()
        .setTitle(`${directory} Commands`)
        // .setColor(``)
        .setDescription('Here Are The List Of Commands')
        .addFields(
          category.commands.map((cmd) => {
            return {
              name: `\`${cmd.name}\``,
              value: cmd.description,
              inline: true
            }
          })
        )

      // interaction.editReply({ embeds: [categoryEmbed], ephemeral: true, })
      interaction.update({
        embeds: [categoryEmbed]
      })
    })
    collector.on('end', () => {
      initialMessage.edit({ components: components(true) })
    })
  }
}
