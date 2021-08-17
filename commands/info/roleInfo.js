const { MessageEmbed } = require('discord.js');

module.exports = {
    name: "roleinfo",
    category: "extra",
    permissions: ["SEND_MESSAGES"],
    cooldown: 30,

  run: async (client, message, args) => {
        let role = message.mentions.roles.first() || message.guild.roles.cache.get(args[0])

        if (!role) return message.reply('Please specify a role for me to give you info on!')

        const embed = new MessageEmbed()
            .setTitle(`${role.name} stats\n​`)
            .setColor(role.hexColor)
            .setThumbnail(message.guild.iconURL({ dynamic: true }))
            .setDescription(`**__General__**\n\n`
                + `**Name:**   ${role.name}\n`
                + `**Color:**   ${role.hexColor}\n`
                + `**ID:**   ${role.id}\n`
                + `**Members:**   ${role.members.size}\n`
                + `**Mentionable:**   ${role.mentionable ? 'Yes' : 'No'}\n`
                + `**Position:**   ${role.rawPosition}\n`
                + `**Creation Date:**   ${role.createdAt.toLocaleDateString("en-us")}\n\n`
            )


        await message.channel.send({embeds: [embed]})
    }
}