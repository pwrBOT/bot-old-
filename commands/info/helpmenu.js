const Discord = require('discord.js')

module.exports = {
  name: 'help',
  aliases: ['h'],
  description: 'Help Menu With All The Bots Commands',
  permissions: ['SEND_MESSAGES'],
  cooldown: 0,

  run: async (client, message, args) => {
    const directories = [
      ...new Set(client.commands.map((cmd) => cmd.directory))
    ]

    const formatString = (string) => `${string[0].toUpperCase()}${string.slice(1).toLowerCase()}` // ??? Just no? :(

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

    const embed = new Discord.MessageEmbed().setDescription('Please Choose a Category In The Dropdown Menu')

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
                  description: `Comamnds From The ${cmd.directory} Category`
                }
              })
            )
        )
    ]

    const initialMessage = await message.reply({ // ??? unused variable
      embeds: [embed],
      components: components(false)
    })

    const collector = message.channel.createMessageComponentCollector({
      componentType: 'SELECT_MENU'
    })

    collector.on('collect', (interaction) => {
      const [directory] = interaction.values
      const category = categories.find(x => x.directory.toLowerCase() === directory)

      const categoryEmbed = new Discord.MessageEmbed()
        .setAuthor(client.user.tag, client.user.displayAvatarURL({ dynamic: true }))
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

      interaction.reply({ embeds: [categoryEmbed], ephemeral: true })
    })
  }
}
