module.exports = {
    name: 'clear',
    aliases: ['delete', 'purge'],
    cooldown: 5,
    description: 'Deletes an amount of messages',
    botperms: ['MANAGE_MESSAGES'],

    run: async (_, message, args) => {
        const member = message.mentions.members.first()
        const msgs = message.channel.messages.fetch()

        // members messages
        if (member) {
            if (!args[1]) {
                const userMsgs = (await msgs).filter((m) => m.author.id === member.id)

                await message.channel.bulkDelete(userMsgs);
                message.channel.send(`${member}'s messages have been deleted`)
            }

        // bots messages
        } else if (args[0].toLowerCase() === 'bot' || args[0].toLowerCase() === 'bots') {
            const botMsgs = (await msgs).filter((m) => m.author.bot === true)

            await message.channel.bulkDelete(botMsgs);
            message.channel.send(`All bots messages have been deleted`)

        // humans messages
        } else if (args[0].toLowerCase() === 'human' || args[0].toLowerCase() === 'humans') {
            const humanMsgs = (await msgs).filter((m) => m.author.bot === false)

            await message.channel.bulkDelete(humanMsgs);
            message.channel.send(`All humans messages have been deleted`)

        // channel as a whole
        } else if (args[0].toLowerCase() === 'channel') {
            if (!message.member.permissions.has('MANAGE_CHANNELS')) return message.channel.send('You dont have the correct permissions for this command!');

            if (!message.guild.me.permissions.has('MANAGE_CHANNELS')) return message.channel.send('I dont have `MANAGE_CHANNELS` permissions which are required for this feature!');

            const nukeChannel = message.channel;
            if (!nukeChannel.deletable) return message.reply('Channel is not deletable! May be because I dont have the correct permissions!')

            await nukeChannel.clone().catch(err => console.log(err));
            await nukeChannel.delete().catch(err => console.log(err));

        // else just check and delete an amount of messages in the channel
        } else {
            // if no args[0] return
            if (!args[0]) return message.channel.send('Please specify how many messages to clear (1 - 100)')

            // if args[0] is NaN return
            if (isNaN(args[0])) return message.channel.send('Numbers or a member only!')

            // if args[0] is > 100 return this is because thats the max
            if (parseInt(args[0]) > 100) return message.channel.send('Minimum: 1, Maximum: 100')

            // if args[0] is > 100 return this is because thats the min
            if (parseInt(args[0]) < 1) return message.channel.send('Minimum: 1, Maximum: 100');


            await message.channel
                .bulkDelete(parseInt(args[0]))
                .catch((err) => console.log(err));
            message.channel.send(`Deleted ${Number(args[0])} messages successfully`)
        }
    }
}