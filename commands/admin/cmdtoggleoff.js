const guild = require('../../models/guild')

module.exports = {
    name : 'disable',
    permissions: [],
    
 run: async (client, message, args, language, Discord) => {
        if(!message.member.permissions.has('ADMINISTRATOR')) return message.channel.send('You need administrator permissions to use this command')

        const command = args[0];
        if(!command) return message.channel.send('Please specify a command')
        if(!!client.commands.get(command) === false) return message.channel.send('This command does not exist');


        guild.findOne({ guild: message.guild.id }, async(err, data) => {
            if(err) throw err;
            if(data) {
                if(data.cmds.includes(command)) return message.channel.send('This command has already been disabled.');
                data.cmds.push(command)
            } 
            await data.save()
            message.channel.send(`Command **${command}** has been **disabled**`)
        })
    }
}