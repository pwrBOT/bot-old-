const client = require('../index')
require('dotenv').config()
const Levels = require('discord-xp')
const Discord = require('discord.js')
const guildSchema = require('../models/guild')
const userSchema = require('../models/user')
const cooldownSchema = require('../models/commandCooldowns')
client.on('messageCreate', async (message) => {
    if (message.author.bot) return;

    const guild = await guildSchema.findOne({ guildId: message.guild.id })
    const user = await userSchema.findOne({ userId: message.author.id, guildId: message.guild.id })
    // If The Guild Doesnt Have A Profile Create One
    if (!guild) {
        await guildSchema.create({
            guildId: message.guild.id,
            prefix: 'p',
            language: 'en',
            tickets: 0,
            pot: 0
        })
    }
    // If The User Doesnt Have A Profile Create One
    if (!user) {
        await userSchema.create({
            guildId: message.guild.id,
            userId: message.author.id,
            currency: {
                coins: 1000,
                bank: 0,
                lotteryWins: 0,
                streak: 0,
            }
        })
    }

    // Triggers (If The Message Is A Trigger Then Send The Chosen Response)
    if (guild.triggers) {
        if (message.content.startsWith(`${guild.prefix}trigger` || `${guild.prefix} trigger`)) return
        const arr = []
        guild.triggers.map(i => {
            arr.push(i.trigger)
        })
        for (const i in arr) {
            if (message.content.toLowerCase().includes(arr[i])) {
                guild.triggers.map((prop, index) => {
                    if (index == i) message.reply(prop.response)
                })
            }
        }
    }

    // Get The Guilds Prefix 
    if (guild.prefix === null || !guild.prefix && guild) {
        await guildSchema.findOneAndUpdate({ guildId: message.guild.id }, {
            $set: {
                prefix: 'p'
            }
        })
    }

    if (guild.prefix) {
        prefix = guild.prefix
    } else prefix = 'p'

    // Get The Guilds Selected Language
    if (!guild.language) {
        language = 'en'
    } else language = guild.language



    const getLevelChannel = guild.levelChannel
    const Levels = require('discord-xp')
    const levelChannel = message.guild.channels.cache.get(getLevelChannel)
    const randomXp = Math.floor(Math.random() * process.env.xpMultiplyer) + 1
    const levelUp = await Levels.appendXp(message.author.id, message.guild.id, randomXp)
    const userLvl = await Levels.fetch(message.author.id, message.guild.id)
    if (getLevelChannel && levelUp && levelChannel) {
        const levelEmbed = new Discord.MessageEmbed()
            .setAuthor(message.author.tag, message.author.displayAvatarURL({ dynamic: true }))
            .setDescription(`<@${message.author.id}> leveled Up to ${userLvl.level} in **${message.guild.name}**'s Server :tada:!`)
            .setColor('BLUE')

        levelChannel.send({ embeds: [levelEmbed] })
    }

    if (!message.guild || !message.content.toLowerCase().startsWith(prefix)) return;

    const [cmd, ...args] = message.content
        .slice(prefix.length)
        .trim()
        .split(' ')

    const command = client.commands.get(cmd.toLowerCase()) || client.commands.find(a => a.aliases && a.aliases.includes(cmd))
    if (!command) return

    if (guild) {
        if (guild.cmds.includes(command.name)) {
            return message.channel.send('This Command Is Blocked For This Guild!')
        }
    }

    // Permission Handlers (START)
    const validPermissions = [
        'CREATE_INSTANT_INVITE',
        'KICK_MEMBERS',
        'BAN_MEMBERS',
        'ADMINISTRATOR',
        'MANAGE_CHANNELS',
        'MANAGE_GUILD',
        'ADD_REACTIONS',
        'VIEW_AUDIT_LOG',
        'PRIORITY_SPEAKER',
        'STREAM',
        'VIEW_CHANNEL',
        'SEND_MESSAGES',
        'SEND_TTS_MESSAGES',
        'MANAGE_MESSAGES',
        'EMBED_LINKS',
        'ATTACH_FILES',
        'READ_MESSAGE_HISTORY',
        'MENTION_EVERYONE',
        'USE_EXTERNAL_EMOJIS',
        'VIEW_GUILD_INSIGHTS',
        'CONNECT',
        'SPEAK',
        'MUTE_MEMBERS',
        'DEAFEN_MEMBERS',
        'MOVE_MEMBERS',
        'USE_VAD',
        'CHANGE_NICKNAME',
        'MANAGE_NICKNAMES',
        'MANAGE_ROLES',
        'MANAGE_WEBHOOKS',
        'MANAGE_EMOJIS_AND_STICKERS',
        'USE_APPLICATION_COMMANDS',
        'REQUEST_TO_SPEAK',
        'MANAGE_THREADS',
        'USE_PUBLIC_THREADS',
        'USE_PRIVATE_THREADS',
        'USE_EXTERNAL_STICKERS'
    ]

    if (command.userperms) {
        if (command.userperms.length) {
            const invalidPerms = []
            for (const perm of command.userperms) {
                if (!validPermissions.includes(perm)) {
                    return console.log(`Invalid Permissions ${perm}`)
                }
                if (!message.member.permissions.has(perm)) {
                    invalidPerms.push(perm)
                }
            }
            if (invalidPerms.length) {
                return message.channel.send(`You Are Missing Permissions: \`${invalidPerms}\``)
            }
        }
    }
    if (command.botperms) {
        if (command.botperms.length) {
            const invalidPerms = []
            for (const perm of command.botperms) {
                if (!validPermissions.includes(perm)) {
                    return console.log(`Invalid Permissions ${perm}`)
                }
                if (!message.guild.me.permissions.has(perm)) {
                    invalidPerms.push(perm)
                }
            }
            if (invalidPerms.length) {
                return message.channel.send(`Im Missing Permissions: \`${invalidPerms}\``)
            }
        }
    }
    // Permission Handlers (END)

    // Get the servers language (config)
    lang = require(`../language/${language}`)

    // // Run the command
    // await command.run(client, message, args, lang, Discord, guild)




    if (command.cooldown) {
        const current_time = Date.now();
        const cooldown_amount = (command.cooldown) * 1000

        cooldownSchema.findOne({ userId: message.author.id, cmd: command.name }, async (err, data) => {
            if (data) {
                const expiration_time = data.time + cooldown_amount;

                if (current_time < expiration_time) {
                    const time_left = (expiration_time - current_time) / 1000

                    if (time_left.toFixed(1) >= 3600) {
                        let hour = (time_left.toFixed(1) / 3600);
                        return message.reply(`Please wait ${parseInt(hour)} more hours before using \`${command.name}\`!`)
                    }
                    if (time_left.toFixed(1) >= 60) {
                        let minute = (time_left.toFixed(1) / 60);
                        return message.reply(`Please wait ${parseInt(minute)} more minutes before using \`${command.name}\`!`)
                    }
                    let seconds = (time_left.toFixed(1));
                    return message.reply(`Please wait ${parseInt(seconds)} more seconds before using \`${command.name}\`!`)
                } else {
                    await cooldownSchema.findOneAndUpdate({ userId: message.author.id, cmd: command.name }, { time: current_time });
                    command.run(client, message, args, lang, Discord, guild)


                    //Command Usage Logs
                    let botDevLogChannel = client.channels.cache.get('876674268258242620')

                    const commandEmbed = new Discord.MessageEmbed()
                        .setTitle('Command Ran!')
                        .setAuthor(message.author.tag, message.author.displayAvatarURL())
                        .setThumbnail(message.guild.iconURL())
                        .setDescription(`Command: \`${command.name}\` \nBy: \`${message.author.tag}\` (${message.author.id}) \nIn: \`${message.guild.name}\` (${message.guild.id})\n\nWhole Message: __${message.content}__`)
                        .setTimestamp()
                    botDevLogChannel.send({ embeds: [commandEmbed] })
                }
            } else {
                command.run(client, message, args, lang, Discord, guild)

                let botDevLogChannel = client.channels.cache.get('876674268258242620')

                const commandEmbed = new Discord.MessageEmbed()
                    .setTitle('Command Ran!')
                    .setAuthor(message.author.tag, message.author.displayAvatarURL())
                    .setThumbnail(message.guild.iconURL())
                    .setDescription(`Command: \`${command.name}\` \nBy: \`${message.author.tag}\` (${message.author.id}) \nIn: \`${message.guild.name}\` (${message.guild.id})\n\nWhole Message: __${message.content}__`)
                    .setTimestamp()
                botDevLogChannel.send({ embeds: [commandEmbed] })


                new cooldownSchema({
                    userId: message.author.id,
                    cmd: command.name,
                    time: current_time,
                    cooldown: command.cooldown,
                }).save();
            }
        })
    }
})