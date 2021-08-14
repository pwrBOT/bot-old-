module.exports = {
  name: 'unban',
  description: 'This command unbans a memeber from the guild!',
  permissions: ['ADMINISTRATOR', 'BAN_MEMBERS'],
  cooldown: 2,

  run: async (client, message, args) => {
    if (!args[0]) return message.channel.send('Please provide a users id to unban!')

    if (!message.member.permissions.has('BAN_MEMBERS')) { return message.channel.send('You dont have `BAN_MEMBERS` permissions which are required for this feature!') }

    if (!message.guild.me.permissions.has('BAN_MEMBERS')) { return message.channel.send('I dont have `BAN_MEMBERS` permissions which are required for this feature!') }

    if (args[0]) {
      const user = await message.guild.members.unban(args[0]);
      message.channel.send(`**${user.tag}** was unbanned!`);
    } else return message.channel.send('They were either not banned or I could not unban them! Try to unban them by doing `p unban <userID>`');
  }
}
