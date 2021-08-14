const Guild = require('../../models/guild')

module.exports = {
    name: 'enable',
    permissions: [],

    run: async (client, message, args) => {
        if (!message.member.permissions.has('ADMINISTRATOR')) return message.channel.send('You need administrator permissions to use this command');

        const command = args[0];
        if (!command) return message.channel.send('Please specify a command');
        if (!!client.commands.get(command) === false) return message.channel.send('This command does not exist'); // If the "command" is not a command then it will reply

        Guild.findOne({ guildId: message.guild.id }, async (err, data) => {
            if (err) throw err;
            if (data) {
                if (data.cmds.includes(command)) {
                    let commandNumber; // ???

                    for (let i = 0; i < data.cmds.length; i++) {
                        if (data.cmds[i] === command) data.cmds.splice(i, 1);
                    }

                    await data.save();
                    message.channel.send(`**Enabled ${command}**!`);
                } else return message.channel.send('That command isnt turned off');
            }
        });
    }
}