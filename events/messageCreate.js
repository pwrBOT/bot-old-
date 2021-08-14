const client = require('../index')
require('dotenv').config()
const { Database } = require('quickmongo')
const mongoDBURL = process.env.mongooseConnectionString
const db = new Database(mongoDBURL)
const Levels = require('discord-xp')
const Discord = require('discord.js')
const guild = require('../models/guild')
client.on('messageCreate', async (message) => {
    if(message.author.bot) return



  guild.findOne({ guildId: message.guild.id }, async (err, data) => {
    if (!data || !data.triggers) return;
    if (message.content.startsWith(`${data.prefix}trigger` || `${data.prefix} trigger`)) return;
    let arr = [];
    data.triggers.map(i => {
      arr.push(i.trigger);
    });
    for (let i in arr) {
      if (message.content.toLowerCase().includes(arr[i])) data.triggers.map((prop, index) => {
        if (index == i) message.reply(prop.response)
      })
    }
  })


    const guildCheck = await guild.findOne({ guildId: message.guild.id })

    guild.findOne({ guildId: message.guild.id }, async (err, data) => {
        if (!data) return console.log('No Data')

        // Prefix Get Start
        if (data.prefix === null) {
            await guild.findOneAndUpdate({ guildId: message.guild.id }, {
                $set: {
                    prefix: 'p'
                }
            })
        }

        if (data.prefix) {
            prefix = `${data.prefix}`
        } else prefix = 'p'
        // Prefix Get End

        if (!data.language) {
            language = 'en'
        } else language = data.language
    })
    const getLevelChannel = await db.get(`level-${message.guild.id}`)
    const levelChannelCheck = await db.fetch(`level-${message.guild.id}`)

    if (levelChannelCheck) {
        if (message.author.bot) return
        const Levels = require('discord-xp')

        const levelChannel = message.guild.channels.cache.get(getLevelChannel)
        const randomXp = Math.floor(Math.random() * process.env.xpMultiplyer) + 1
        const levelUp = await Levels.appendXp(message.author.id, message.guild.id, randomXp)
        const user = await Levels.fetch(message.author.id, message.guild.id)
        if (levelUp) {
            const levelEmbed = new Discord.MessageEmbed()
                .setAuthor(message.author.tag, message.author.displayAvatarURL({ dynamic: true }))
                .setDescription(`<@${message.author.id}> leveled Up to ${user.level} in **${message.guild.name}**'s Server :tada:!`)
                .setColor('BLUE')
            levelChannel.send({ embeds: [levelEmbed] })
        }
    }

    if (
        message.author.bot ||
        !message.guild ||
        !message.content.toLowerCase().startsWith(prefix)
    ) { return }


    const [cmd, ...args] = message.content
        .slice(prefix.length)
        .trim()
        .split(' ')

    const command = client.commands.get(cmd.toLowerCase()) || client.commands.find(a => a.aliases && a.aliases.includes(cmd))

    if (!command) return

    if (guildCheck) {
        if (guildCheck.cmds.includes(command.name)) return message.channel.send("This command was blocked by the server Owner(s)")
    }

    const validPermissions = [
        `CREATE_INSTANT_INVITE`,
        `KICK_MEMBERS`,
        `BAN_MEMBERS`,
        `ADMINISTRATOR`,
        `MANAGE_CHANNELS`,
        `MANAGE_GUILD`,
        `ADD_REACTIONS`,
        `VIEW_AUDIT_LOG`,
        `PRIORITY_SPEAKER`,
        `STREAM`,
        `VIEW_CHANNEL`,
        `SEND_MESSAGES`,
        `SEND_TTS_MESSAGES`,
        `MANAGE_MESSAGES`,
        `EMBED_LINKS`,
        `ATTACH_FILES`,
        `READ_MESSAGE_HISTORY`,
        `MENTION_EVERYONE`,
        `USE_EXTERNAL_EMOJIS`,
        `VIEW_GUILD_INSIGHTS`,
        `CONNECT`,
        `SPEAK`,
        `MUTE_MEMBERS`,
        `DEAFEN_MEMBERS`,
        `MOVE_MEMBERS`,
        `USE_VAD`,
        `CHANGE_NICKNAME`,
        `MANAGE_NICKNAMES`,
        `MANAGE_ROLES`,
        `MANAGE_WEBHOOKS`,
        `MANAGE_EMOJIS_AND_STICKERS`,
        `USE_APPLICATION_COMMANDS`,
        `REQUEST_TO_SPEAK`,
        `MANAGE_THREADS`,
        `USE_PUBLIC_THREADS`,
        `USE_PRIVATE_THREADS`,
        `USE_EXTERNAL_STICKERS`,
    ]
    if (command.permissions) {
        if (command.permissions.length) {
            let invalidPerms = []
            for (const perm of command.permissions) {
                if (!validPermissions.includes(perm)) {
                    return console.log(`Invalid Permissions ${perm}`);
                }
                if (!message.member.permissions.has(perm)) {
                    invalidPerms.push(perm);
                }
            }
            if (invalidPerms.length) {
                return message.channel.send(`Missing Permissions: \`${invalidPerms}\``);
            }
        }
    }
    lang = require(`../language/${language}`)

    await command.run(client, message, args, lang, Discord, guild)
})
