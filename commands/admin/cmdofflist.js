const Discord = require('discord.js');
const Guild = require('../../models/guild')

module.exports = {
    name: 'list',
    permissions: [],

    run: async (client, message, args) => {
        if (!message.member.permissions.has('ADMINISTRATOR')) return message.channel.send('You need administrator permissions to use this command');

        Guild.findOne({ guildId: message.guild.id }, async (err, data) => {
            if (err) throw err;
            console.log(data.cmds); // ????
            if (data.cmds) {
                let listEmbed = new Discord.MessageEmbed()
                    .setAuthor(`Blocked Cmds For ${message.guild.name}`, message.guild.iconURL({ dynamic: true }))
                    .setDescription(`${(data.cmds).join(',\n')}`)
                    .setColor('YELLOW')
                    .setTimestamp();
                message.channel.send({ embeds: [listEmbed] });
            } else return message.channel.send(`There is now blocked cmds`);
        });
    }
}