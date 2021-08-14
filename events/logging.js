const client = require('../index')
const Discord = require('discord.js')
const guild = require('../models/guild')
// ALL DONE | LOG CHANNEL = logsChannel |
// _______________________________________________________________________________________________
// CHANNEL LOGS
// CHANNEL CREATE
client.on('channelCreate', (channel) => {
    guild.findOne({ guildId: channel.guild.id }, async (err, data) => {
        if (!data.logsChannel) return;
        const user = await channel.guild.fetchAuditLogs({
            type: 'CHANNEL_CREATE'
        }).then(audit => audit.entries.first())
        const entry = user.executor

        let logsembed = new Discord.MessageEmbed()
            .setTitle("CHANNEL CREATED")
            .setDescription(`**Creator -> <@${entry.id}> (${entry.id})**\n**Name Of Channel ->** ${channel.name}\n**ID Of Channel ->** ${channel.id}\n**Channel Type ->** ${channel.type}`)
            .setColor("YELLOW")
            .setTimestamp()

        client.channels.cache.get(data.logsChannel).send({ embeds: [logsembed] })
    })
}) // DONE
// CHANNEL DELETE 
client.on('channelDelete', (channel) => {
    guild.findOne({ guildId: channel.guild.id }, async (err, data) => {
        if (!data.logsChannel) return;
        const user = await channel.guild.fetchAuditLogs({
            type: 'CHANNEL_DELETE'
        }).then(audit => audit.entries.first())
        const entry = user.executor

        let logsembed = new Discord.MessageEmbed()
            .setTitle("CHANNEL DELETED")
            .setDescription(`**Deleter -> <@${entry.id}> (${entry.id})**\n**Name Of Channel ->** ${channel.name}\n**ID Of Channel ->** ${channel.id}\n**Channel Type ->** ${channel.type}`)
            .setColor("RED")
            .setTimestamp()

        client.channels.cache.get(data.logsChannel).send({ embeds: [logsembed] })
    })
}) // DONE
// _______________________________________________________________________________________________

// THREAD LOGS
// THREAD CREATE 
client.on('threadCreate', (thread) => {
    guild.findOne({ guildId: thread.guild.id }, async (err, data) => {
        if (!data.logsChannel) return;
        const user = await thread.guild.fetchAuditLogs({
            type: 'THREAD_CREATE'
        }).then(audit => audit.entries.first())
        const entry = user.executor

        let logsembed = new Discord.MessageEmbed()
            .setTitle("THREAD CREATED")
            .setDescription(`**Creator -> <@${entry.id}> (${entry.id})**\n**Name Of Thread ->** ${thread.name}\n**ID Of Thread ->** ${thread.id}`)
            .setColor("YELLOW")
            .setTimestamp()

        client.channels.cache.get(data.logsChannel).send({ embeds: [logsembed] })
    })
}) // DONE
// THREAD DELETE 
client.on('threadDelete', (thread) => {
    guild.findOne({ guildId: thread.guild.id }, async (err, data) => {
        if (!data.logsChannel) return;
        const user = await thread.guild.fetchAuditLogs({
            type: 'THREAD_CREATE'
        }).then(audit => audit.entries.first())
        const entry = user.executor

        let logsembed = new Discord.MessageEmbed()
            .setTitle("THREAD DELETED")
            .setDescription(`**Deleter -> <@${entry.id}> (${entry.id})**\n**Name Of Thread ->** ${thread.name}\n**ID Of Thread ->** ${thread.id}`)
            .setColor("RED")
            .setTimestamp()

        client.channels.cache.get(data.logsChannel).send({ embeds: [logsembed] })
    })
}) // DONE
// _______________________________________________________________________________________________

// EMOJI/STICKER LOGS
// EMOJI CREATE
client.on('emojiCreate', (emoji) => {
    guild.findOne({ guildId: emoji.guild.id }, async (err, data) => {
        if (!data.logsChannel) return;
        const user = await emoji.guild.fetchAuditLogs({
            type: 'EMOJI_CREATE'
        }).then(audit => audit.entries.first())
        const entry = user.executor

        let logsembed = new Discord.MessageEmbed()
            .setTitle("EMOJI CREATED")
            .setDescription(`**Creator -> <@${entry.id}> (${entry.id})**\n**Emoji ->** ${emoji}\n**Name Of Emoji ->** ${emoji.name}\n**ID Of Emoji ->** ${emoji.id}`)
            .setColor("YELLOW")
            .setTimestamp()

        client.channels.cache.get(data.logsChannel).send({ embeds: [logsembed] })
    })
}) // DONE
// EMOJI DELETE
client.on('emojiDelete', (emoji) => {
    guild.findOne({ guildId: emoji.guild.id }, async (err, data) => {
        if (!data.logsChannel) return;
        const user = await emoji.guild.fetchAuditLogs({
            type: 'EMOJI_DELETE'
        }).then(audit => audit.entries.first())
        const entry = user.executor

        let logsembed = new Discord.MessageEmbed()
            .setTitle("EMOJI DELETED")
            .setDescription(`**Deleter -> <@${entry.id}> (${entry.id})**\n**Emoji ->** ${emoji.url}\n**Name Of Emoji ->** ${emoji.name}\n**ID Of Emoji ->** ${emoji.id}`)
            .setColor("RED")
            .setTimestamp()

        client.channels.cache.get(data.logsChannel).send({ embeds: [logsembed] })
    })
}) // DONE
// STICKER CREATE 
client.on('stickerCreate', (sticker) => {
    guild.findOne({ guildId: sticker.guild.id }, async (err, data) => {
        if (!data.logsChannel) return;
        const user = await sticker.guild.fetchAuditLogs({
            type: 'STICKER_CREATE'
        }).then(audit => audit.entries.first())
        const entry = user.executor

        let logsembed = new Discord.MessageEmbed()
            .setTitle("STICKER CREATED")
            .setAuthor(`Sticker ->`)
            .setThumbnail(sticker.url)
            .setDescription(`**Creator -> <@${entry.id}> (${entry.id})**\n**Name Of Sticker ->** ${sticker.name}\n**ID Of Sticker ->** ${sticker.id}\n**Description Of Sticker ->** ${sticker.description}`)
            .setColor("YELLOW")
            .setTimestamp()

        client.channels.cache.get(data.logsChannel).send({ embeds: [logsembed] })
    })
}) // DONE
// STICKER DELETE 
client.on('stickerDelete', (sticker) => {
    guild.findOne({ guildId: sticker.guild.id }, async (err, data) => {
        if (!data.logsChannel) return;
        const user = await sticker.guild.fetchAuditLogs({
            type: 'STICKER_DELETE'
        }).then(audit => audit.entries.first())
        const entry = user.executor

        let logsembed = new Discord.MessageEmbed()
            .setTitle("STICKER DELETED")
            .setAuthor(`Sticker ->`)
            .setThumbnail(sticker.url)
            .setDescription(`**Deleter -> <@${entry.id}> (${entry.id})**\n**Name Of Sticker ->** ${sticker.name}\n**ID Of Sticker ->** ${sticker.id}\n**Description Of Sticker ->** ${sticker.description}`)
            .setColor("RED")
            .setTimestamp()

        client.channels.cache.get(data.logsChannel).send({ embeds: [logsembed] })
    })
}) // DONE
// _______________________________________________________________________________________________

// MEMBER LOGS
// MEMBER JOIN
client.on('guildMemberAdd', (member) => {
    guild.findOne({ guildId: member.guild.id }, async (err, data) => {
        if (!data.logsChannel) return;

        let logsembed = new Discord.MessageEmbed()
            .setTitle("MEMBER JOINED")
            .setThumbnail(member.user.displayAvatarURL({ dynamic: true }))
            .setDescription(`**Member -> ${member.user.tag} (${member.user.id})**`)
            .setColor("GREEN")
            .setTimestamp()

        client.channels.cache.get(data.logsChannel).send({ embeds: [logsembed] })
    })
}) // DONE
// MEMBER LEAVE
client.on('guildMemberRemove', (member) => {
    guild.findOne({ guildId: member.guild.id }, async (err, data) => {
        if (!data.logsChannel) return;

        let logsembed = new Discord.MessageEmbed()
            .setTitle("MEMBER LEFT")
            .setThumbnail(member.user.displayAvatarURL({ dynamic: true }))
            .setDescription(`**Member -> ${member.user.tag} (${member.user.id})**`)
            .setColor("RED")
            .setTimestamp()

        client.channels.cache.get(data.logsChannel).send({ embeds: [logsembed] })
    })
}) // DONE
// MEMBER BAN 
client.on('guildBanAdd', async (member) => {
    guild.findOne({ guildId: member.guild.id }, async (err, data) => {
        if (!data.logsChannel) return;
        const user = await member.guild.fetchAuditLogs({
            type: 'MEMBER_BAN_ADD'
        }).then(audit => audit.entries.first())
        const entry = user.executor

        let logsembed = new Discord.MessageEmbed()
            .setTitle("MEMBER BANNED")
            .setThumbnail(member.user.displayAvatarURL({ dynamic: true }))
            .setDescription(`**Banner -> <@${entry.id}> (${entry.id})**\n**Name Of Banned Member ->** ${member.user.tag}\n**ID Of Banned Member ->** ${member.user.id}\n**Reason For Ban ->** ${reason}`)
            .setColor("RED")
            .setTimestamp()

        await member.guild.bans.fetch(member).then(user => logsembed.setDescription(`**Banner -> <@${entry.id}> (${entry.id})**\n**Name Of Banned Member ->** ${user.user.tag}\n**ID Of Banned Member ->** ${user.user.id}\n**Reason For Ban ->** ${user.reason}`))

        client.channels.cache.get(data.logsChannel).send({ embeds: [logsembed] })
    })
}) // DONE
// MEMBER UNBAN
client.on('guildBanRemove', (member) => {
    guild.findOne({ guildId: member.guild.id }, async (err, data) => {
        if (!data.logsChannel) return;
        const user = await member.guild.fetchAuditLogs({
            type: 'MEMBER_BAN_REMOVE'
        }).then(audit => audit.entries.first())
        const entry = user.executor

        let logsembed = new Discord.MessageEmbed()
            .setTitle("MEMBER UNBANNED")
            .setThumbnail(member.user.displayAvatarURL({ dynamic: true }))
            .setDescription(`**Unbanner -> <@${entry.id}> (${entry.id})**\n**Name Of Unbanned Member ->** ${member.user.tag}\n**ID Of Unbanned Member ->** ${member.user.id}`)
            .setColor("RED")
            .setTimestamp()

        client.channels.cache.get(data.logsChannel).send({ embeds: [logsembed] })
    })
}) // DONE
// _______________________________________________________________________________________________

// ROLE LOGS
// ROLE CREATE
client.on('roleCreate', (role) => {
    guild.findOne({ guildId: role.guild.id }, async (err, data) => {
        if (!data.logsChannel) return;
        const user = await role.guild.fetchAuditLogs({
            type: 'ROLE_CREATE'
        }).then(audit => audit.entries.first())
        const entry = user.executor


        let logsembed = new Discord.MessageEmbed()
            .setTitle("ROLE CREATED")
            .setDescription(`**Creator -> <@${entry.id}> (${entry.id})**\n**Name Of Role ->** ${role.name}\n**ID Of Role ->** ${role.id}`)
            .setColor("YELLOW")
            .setTimestamp()

        client.channels.cache.get(data.logsChannel).send({ embeds: [logsembed] })
    })
}) // DONE
// ROLE DELETE
client.on('roleDelete', (role) => {
    guild.findOne({ guildId: role.guild.id }, async (err, data) => {
        if (!data.logsChannel) return;
        const user = await role.guild.fetchAuditLogs({
            type: 'ROLE_DELETE'
        }).then(audit => audit.entries.first())
        const entry = user.executor


        let logsembed = new Discord.MessageEmbed()
            .setTitle("ROLE DELETED")
            .setDescription(`**Deleter -> <@${entry.id}> (${entry.id})**\n**Name Of Role ->** ${role.name}\n**ID Of Role ->** ${role.id}`)
            .setColor("RED")
            .setTimestamp()

        client.channels.cache.get(data.logsChannel).send({ embeds: [logsembed] })
    })
}) // DONE
// _______________________________________________________________________________________________

// MESSAGE LOGS
// MESSAGE DELETE
client.on('messageDelete', (message) => {
    guild.findOne({ guildId: message.guild.id }, async (err, data) => {
        if (!data.logsChannel) return;
        const user = await message.guild.fetchAuditLogs({
            type: 'MESSAGE_DELETE'
        }).then(audit => audit.entries.first())
        const entry = user.executor


        let logsembed = new Discord.MessageEmbed()
            .setTitle("MESSAGE DELETED")
            .setDescription(`**Deleter -> <@${entry.id}> (${entry.id})**\n**Name Of Author ->** ${message.author.tag}\n**ID Of Author ->** ${message.author.id}\n**Message Content ->** \n\`\`\`${message.content}\`\`\``)
            .setColor("YELLOW")
            .setTimestamp()

        client.channels.cache.get(data.logsChannel).send({ embeds: [logsembed] })
    })
}) // DONE
// MESSAGE UPDATE
client.on('messageUpdate', (message, newMessage) => {
    guild.findOne({ guildId: message.guild.id }, async (err, data) => {
        if (!data.logsChannel) return;

        let logsembed = new Discord.MessageEmbed()
            .setTitle("MESSAGE EDITED")
            .setDescription(`**Name Of Author ->** ${message.author.tag}\n**ID Of Author ->** ${message.author.id}\n\n\`\`\`Old: ${message.content}\`\`\`\n \`\`\`New: ${newMessage.content}\`\`\``)
            .setColor("GREEN")
            .setTimestamp()

        client.channels.cache.get(data.logsChannel).send({ embeds: [logsembed] })
    })
}) // DONE
// MESSAGE BULK DELETE
client.on('messageDeleteBulk', async (channel, messages) => {
    guild.findOne({ guildId: channel.guild.id }, async (err, data) => {
        if (!data.logsChannel) return;
        const user = await channel.guild.fetchAuditLogs({
            type: 'MESSAGE_DELETE_BULK'
        }).then(audit => audit.entries.first())
        const entry = user.executor


        let logsembed = new Discord.MessageEmbed()
            .setTitle("MESSAGE BULK DELETED")
            .setDescription(`**Deleter -> <@${entry.id}> (${entry.id})**\n**Channel Messsages Were Deleted In ->** ${channel.name}\n**Messsage Deleted Count ->** ${messages.size}`)
            .setColor("RED")
            .setTimestamp()

        client.channels.cache.get(data.logsChannel).send({ embeds: [logsembed] })
    })
}) // DONE
// _______________________________________________________________________________________________

// LOGGING UPDATES (ROLES, CHANNELS, EMOJIS, USERS, ETC)

// CHANNEL UPDATE
client.on('channelUpdate', (oldChannel, newChannel) => {
    guild.findOne({ guildId: oldChannel.guild.id }, async (err, data) => {
        if (!data.logsChannel) return;
        const user = await oldChannel.guild.fetchAuditLogs({
            type: 'CHANNEL_UPDATE'
        }).then(audit => audit.entries.first())
        const entry = user.executor

        if (oldChannel.name != newChannel.name) {
            let channelNameEmbed = new Discord.MessageEmbed()
                .setTitle("CHANNEL NAME UPDATE")
                .setDescription(`**Updater -> <@${entry.id}> (${entry.id})**\n**Old Name ->** ${oldChannel.name}\n**New Name ->** ${newChannel.name}`)
                .setColor("RED")
                .setTimestamp()

            client.channels.cache.get(data.logsChannel).send({ embeds: [channelNameEmbed] })
        }

        if (oldChannel.topic != newChannel.topic) {
            let channelTopicEmbed = new Discord.MessageEmbed()
                .setTitle("CHANNEL TOPIC UPDATE")
                .setDescription(`**Updater -> <@${entry.id}> (${entry.id})**\n**Old Topic ->** ${oldChannel.topic}\n**New Topic ->** ${newChannel.topic}`)
                .setColor("YELLOW")
                .setTimestamp()

            client.channels.cache.get(data.logsChannel).send({ embeds: [channelTopicEmbed] })
        }
        if (oldChannel.rtcRegion != newChannel.rtcRegion) {
            let channelRegionEmbed = new Discord.MessageEmbed()
                .setTitle("CHANNEL REGION UPDATE")
                .setDescription(`**Updater -> <@${entry.id}> (${entry.id})**\n**Old Region ->** ${oldChannel.rtcRegion}\n**New Region ->** ${newChannel.rtcRegion}`)
                .setColor("YELLOW")
                .setTimestamp()

            client.channels.cache.get(data.logsChannel).send({ embeds: [channelRegionEmbed] })
        }

        if (oldChannel.parentId != newChannel.parentId) {
            let channelCatEmbed = new Discord.MessageEmbed()
                .setTitle("CHANNEL CATEGORY UPDATE")
                .setDescription(`**Updater -> <@${entry.id}> (${entry.id})**\n**Old Category ->** <#${oldChannel.parentId}>\n**New Category ->** <#${newChannel.parentId}>`)
                .setColor("RED")
                .setTimestamp()

            client.channels.cache.get(data.logsChannel).send({ embeds: [channelCatEmbed] })
        }
        if (oldChannel.rateLimitPerUser != newChannel.rateLimitPerUser) {
            let channelCatEmbed = new Discord.MessageEmbed()
                .setTitle("CHANNEL SLOWMODE UPDATE")
                .setDescription(`**Updater -> <@${entry.id}> (${entry.id})**\n**Old Rate Limit ->** 1 Message ${oldChannel.rateLimitPerUser} Seconds\n**New Category ->** 1 Message ${newChannel.rateLimitPerUser} Seconds`)
                .setColor("RED")
                .setTimestamp()

            client.channels.cache.get(data.logsChannel).send({ embeds: [channelCatEmbed] })
        }

    })
}) // DONE


// ROLE UPDATE 
client.on('roleUpdate', (oldRole, newRole) => {
    
    guild.findOne({ guildId: oldRole.guild.id }, async (err, data) => {
        if (!data.logsChannel) return;
        const user = await oldRole.guild.fetchAuditLogs({
            type: 'ROLE_UPDATE'
        }).then(audit => audit.entries.first())
        const entry = user.executor

        if (oldRole.name != newRole.name) {
            let roleNameEmbed = new Discord.MessageEmbed()
                .setTitle("ROLE NAME UPDATE")
                .setDescription(`**Updater -> <@${entry.id}> (${entry.id})**\n**Old Name ->** ${oldRole.name}\n**New Name ->** ${newRole.name}`)
                .setColor("YELLOW")
                .setTimestamp()

            client.channels.cache.get(data.logsChannel).send({ embeds: [roleNameEmbed] })
        }

        if (oldRole.color != newRole.color) {
            const url1 = `https://www.color-hex.com/color/${oldRole.hexColor.slice(1)}`
            const url2 = `https://www.color-hex.com/color/${newRole.hexColor.slice(1)}`
            let roleColorEmbed = new Discord.MessageEmbed()
                .setTitle("ROLE COLOR UPDATE")
                .setDescription(`**Updater -> <@${entry.id}> (${entry.id})**\n**Old Color ->** ${oldRole.color} [${oldRole.hexColor}](${url1})\n**New Color ->** ${newRole.color} [${newRole.hexColor}](${url2})`)
                .setColor('GREEN')
                .setTimestamp()
            client.channels.cache.get(data.logsChannel).send({ embeds: [roleColorEmbed] })
        }

        if (oldRole.permissions.bitfield != newRole.permissions.bitfield) {
            let rolePermEmbed = new Discord.MessageEmbed()
                .setTitle(`ROLE PERM UPDATE`)
                .setColor('RED')
                .setDescription(`**Updater -> <@${entry.id}> (${entry.id})**\n**Role ->** <@&${newRole.id}> (${newRole.id})`)
                .setTimestamp();

            client.channels.cache.get(data.logsChannel).send({ embeds: [rolePermEmbed] })
        }
    })
}) // DONE

// EMOJI UPDATE
client.on('emojiUpdate', (oldEmoji, newEmoji) => {
    
    guild.findOne({ guildId: oldEmoji.guild.id }, async (err, data) => {
        if (!data.logsChannel) return;
        const user = await oldEmoji.guild.fetchAuditLogs({
            type: 'EMOJI_UPDATE'
        }).then(audit => audit.entries.first())
        const entry = user.executor

        if (oldEmoji.name != newEmoji.name) {
            let emojiNameEmbed = new Discord.MessageEmbed()
                .setTitle("EMOJI NAME UPDATE")
                .setDescription(`**Updater -> <@${entry.id}> (${entry.id})**\n**Old Name ->** ${oldEmoji.name}\n**New Name ->** ${newEmoji.name}`)
                .setColor("YELLOW")
                .setTimestamp()

            client.channels.cache.get(data.logsChannel).send({ embeds: [emojiNameEmbed] })
        }
    })
}) // DONE

// STICKER UPDATE
client.on('stickerUpdate', (oldSticker, newSticker) => {
    guild.findOne({ guildId: oldSticker.guild.id }, async (err, data) => {
        if (!data.logsChannel) return;
        const user = await oldSticker.guild.fetchAuditLogs({
            type: 'STICKER_UPDATE'
        }).then(audit => audit.entries.first())
        const entry = user.executor

        if (oldSticker.description != newSticker.description) {
            let stickerDescriptionEmbed = new Discord.MessageEmbed()
                .setTitle("STICKER DESCRIPTION UPDATE")
                .setDescription(`**Updater -> <@${entry.id}> (${entry.id})**\n**Old Description ->** ${oldSticker.description}\n**New Description ->** ${newSticker.description}`)
                .setColor("YELLOW")
                .setTimestamp()

            client.channels.cache.get(data.logsChannel).send({ embeds: [stickerDescriptionEmbed] })
        }
        if (oldSticker.name != newSticker.name) {
            let stickerNameEmbed = new Discord.MessageEmbed()
                .setTitle("STICKER NAME UPDATE")
                .setDescription(`**Updater -> <@${entry.id}> (${entry.id})**\n**Old Name ->** ${oldSticker.name}\n**New Name ->** ${newSticker.name}`)
                .setColor("YELLOW")
                .setTimestamp()

            client.channels.cache.get(data.logsChannel).send({ embeds: [stickerNameEmbed] })
        }
    })
}) // DONE

// THREAD UPDATE
client.on('threadUpdate', (oldThread, newThread) => {
    guild.findOne({ guildId: oldThread.guild.id }, async (err, data) => {
        if (!data.logsChannel) return;
        const user = await oldThread.guild.fetchAuditLogs({
            type: 'THREAD_UPDATE'
        }).then(audit => audit.entries.first())
        const entry = user.executor

        if (oldThread.name != newThread.name) {
            let threadNameEmbed = new Discord.MessageEmbed()
                .setTitle("THREAD NAME UPDATE")
                .setDescription(`**Updater -> <@${entry.id}> (${entry.id})**\n**Old Name ->** ${oldThread.name}\n**New Name ->** ${newThread.name}`)
                .setColor("YELLOW")
                .setTimestamp()

            client.channels.cache.get(data.logsChannel).send({ embeds: [threadNameEmbed] })
        }
    })
}) // DONE 

// USER UPDATE 
client.on('guildMemberUpdate', (old, member) => {
    
    const newNick = member.guild.members.cache.get(member.user.id)
    guild.findOne({ guildId: old.guild.id }, async (err, data) => {
        if (!data.logsChannel) return;
        const user = await old.guild.fetchAuditLogs({
            type: 'GUILD_MEMBER_UPDATE'
        }).then(audit => audit.entries.first())
        const entry = user.executor

        if (!old.premiumSince && member.premiumSince) {
            let boostEmbed = new Discord.MessageEmbed()
                .setTitle(`SERVER BOOST`)
                .setDescription(`**Booster ->** ${member} (${member.user.id})`)
                .setColor('PINK')
                .setTimestamp()
            client.channels.cache.get(data.logsChannel).send({ embeds: [boostEmbed] })
        }

        // Look to see if user has stopped boosted the server
        if (old.premiumSince && !member.premiumSince) {
            let unBoostEmbed = new Discord.MessageEmbed()
                .setTitle(`SERVER UNBOOST`)
                .setDescription(`**Old Booster ->** ${member} (${member.user.id})`)
                .setColor('BLUE')
                .setTimestamp()
            client.channels.cache.get(data.logsChannel).send({ embeds: [unBoostEmbed] })
        }

        if (old.nickname != member.nickname) {
            let nickEmbed = new Discord.MessageEmbed()
                .setTitle("MEMBER NICKNAME UPDATE")
                .setDescription(`**Updater -> <@${entry.id}> (${entry.id})**\n**Member ->** ${member.user.tag} (${member.user.id})\n**Nickname ->** OLD: ${old.displayName} -> NEW: ${newNick.displayName}`)
                .setColor("YELLOW")
                .setTimestamp()

            client.channels.cache.get(data.logsChannel).send({ embeds: [nickEmbed] })
        }

        // ROLES UPDATED FOR A MEMBER
        const rolesAdded = await member.roles.cache.filter(x => !old.roles.cache.get(x.id));
        const rolesRemoved = await old.roles.cache.filter(x => !member.roles.cache.get(x.id));

        const rolesA = rolesAdded
            .map((role) => `<@&${role.id}>`)
            .join(`, `)

        const rolesR = rolesRemoved
            .map((role) => `<@&${role.id}>`)
            .join(`, `)

        if (rolesAdded.size != 0 || rolesRemoved.size != 0) {

            let roleEmbed = new Discord.MessageEmbed()
                .setColor("RED")
                .setTimestamp()
            if (rolesAdded.size == 0) {
                roleEmbed.setDescription(`**Member ->** ${member} (${member.user.id})\n**Role Removed ->** ${rolesR}`)
                roleEmbed.setTitle(`ROLE REMOVED TO MEMBER`)
            } else {
                roleEmbed.setDescription(`**Member ->** ${member} (${member.user.id})\n**Role Added ->** ${rolesA}`)
                roleEmbed.setTitle(`ROLE ADDED TO MEMBER`)
            }
            client.channels.cache.get(data.logsChannel).send({ embeds: [roleEmbed] })
        }
    })
}) // DONE

// VOICE CHANNEL UPDATE (USER)
client.on('voiceStateUpdate', (oldState, newState) => {
    guild.findOne({ guildId: oldState.guild.id }, async (err, data) => {
        if (!data.logsChannel) return;
        const newMember = newState.guild.members.cache.get(newState.id);
        const channel = newState.guild.channels.cache.get(newState.channel?.id ?? newState.channelId);
        const oldChannel = oldState.guild.channels.cache.get(oldState.channel?.id ?? oldState.channelId);

        if (!oldChannel && channel) {
            let joinEmbed = new Discord.MessageEmbed()
                .setTitle(`MEMBER JOINED VC`)
                .setDescription(`**${newMember} has joined ${channel}**`)
                .setColor('GREEN')
                .setTimestamp()

            client.channels.cache.get(data.logsChannel).send({ embeds: [joinEmbed] })
        }

        if (oldChannel && !channel) {
            let leftEmbed = new Discord.MessageEmbed()
                .setTitle(`MEMBER LEFT VC`)
                .setDescription(`**${newMember} has left ${oldChannel}**`)
                .setColor('GREEN')
                .setTimestamp()

            client.channels.cache.get(data.logsChannel).send({ embeds: [leftEmbed] })
        }

        if (oldChannel && channel && oldChannel != channel) {
            let switchEmbed = new Discord.MessageEmbed()
                .setTitle(`MEMBER SWITCHED VCS`)
                .setDescription(`**${newMember} has went from ${oldChannel} to ${channel}**`)
                .setColor('GREEN')
                .setTimestamp()

            client.channels.cache.get(data.logsChannel).send({ embeds: [switchEmbed] })
        }

        if (oldState.serverDeaf != newState.serverDeaf) {
            let deafEmbed = new Discord.MessageEmbed()
                .setTitle(`MEMBER HAS BEEN ${newState.serverDeaf ? '' : 'UN'}DEAFENED`)
                .setDescription(`**${newMember} was server ${newState.serverDeaf ? '' : 'un'}deafened in ${channel.toString()}**`)
                .setColor("YELLOW")
                .setTimestamp()

            client.channels.cache.get(data.logsChannel).send({ embeds: [deafEmbed] })
        }

        // member has been server (un)muted
        if (oldState.serverMute != newState.serverMute) {
            let muteEmbed = new Discord.MessageEmbed()
                .setTitle(`MEMBER HAS BEEN ${newState.serverMute ? '' : 'UN'}MUTED`)
                .setDescription(`**${newMember} was server ${newState.serverMute ? '' : 'un'}muted in ${channel.toString()}**`)
                .setColor("YELLOW")
                .setTimestamp()

            client.channels.cache.get(data.logsChannel).send({ embeds: [muteEmbed] })
        }

        // member has (stopped/started) streaming
        if (oldState.streaming != newState.streaming) {
            let streamEmbed = new Discord.MessageEmbed()
                .setTitle(`MEMBER HAS ${newState.streaming ? 'STARTED' : 'STOPPED'} STREAMING`)
                .setDescription(`**${newMember} has ${newState.streaming ? 'started' : 'stopped'} streaming in ${channel.toString()}**`)
                .setColor("YELLOW")
                .setTimestamp()

            client.channels.cache.get(data.logsChannel).send({ embeds: [streamEmbed] })
        }
    })
}) // DONE

// GUILD UPDATE
client.on('guildUpdate', (oldGuild, newGuild) => {
    
    guild.findOne({ guildId: newGuild.id }, async (err, data) => {
        if (!data.logsChannel) return;

        const user = await newGuild.fetchAuditLogs({
            type: 'GUILD_UPDATE'
        }).then(audit => audit.entries.first())
        const entry = user.executor

        if (oldGuild.name != newGuild.name) {
            let guildNameEmbed = new Discord.MessageEmbed()
                .setTitle(`GUILD NAME UPDATE`)
                .setColor(`RED`)
                .setDescription(`**Updater ->** <@${entry.id}> (${entry.id})\n**Old Name ->** ${oldGuild.name}\n**New Name ->** ${newGuild.name}`)
                .setTimestamp()
            client.channels.cache.get(data.logsChannel).send({ embeds: [guildNameEmbed] })
        }

        if (oldGuild.premiumTier != newGuild.premiumTier) {
            let guildTierEmbed = new Discord.MessageEmbed()
                .setTitle(`GUILD BOOST TIER UPDATE`)
                .setDescription(`**Server boost ${oldGuild.premiumTier < newGuild.premiumTier ? 'increased' : 'decreased'} (FROM: ${oldGuild.premiumTier} TO: ${newGuild.premiumTier})!**`)
                .setColor(`${oldGuild.premiumTier < newGuild.premiumTier ? 'GREEN' : 'RED'}`)
                .setTimestamp();

            client.channels.cache.get(data.logsChannel).send({ embeds: [guildTierEmbed] })
        }

        if (oldGuild.banner != newGuild.banner) {
            let guildBannerEmbed = new Discord.MessageEmbed()
                .setTitle(`GUILD BANNER UPDATE`)
                .setDescription(`**Updater ->** <@${entry.id}> (${entry.id})\n**Old Banner ->** ${oldGuild.banner || 'NONE'}\n**New Banner ->** ${newGuild.banner}`)
                .setColor(`YELLOW`)
                .setTimestamp();

            client.channels.cache.get(data.logsChannel).send({ embeds: [guildBannerEmbed] })
        }

        if (oldGuild.afkChannel != newGuild.afkChannel) {
            let guildAfkEmbed = new Discord.MessageEmbed()
                .setTitle(`GUILD AFK CHANNEL UPDATE`)
                .setDescription(`**Updater ->** <@${entry.id}> (${entry.id})\n**Old Channel ->** ${oldGuild.afkChannel}\n**New Channel ->** ${newGuild.afkChannel}`)
                .setColor(`YELLOW`)
                .setTimestamp();

            client.channels.cache.get(data.logsChannel).send({ embeds: [guildAfkEmbed] })
        }

        if (oldGuild.vanityURLCode != newGuild.vanityURLCode) {
            let guildUrlEmbed = new Discord.MessageEmbed()
                .setTitle(`GUILD VANITY URL UPDATE`)
                .setDescription(`**Updater ->** <@${entry.id}> (${entry.id})\n**Old Vanity URL ->** \`${oldGuild.vanityURLCode}\`\n**New Vanity URL ->** \`${newGuild.vanityURLCode}\``)
                .setColor(`RED`)
                .setTimestamp();

            client.channels.cache.get(data.logsChannel).send({ embeds: [guildUrlEmbed] })
        }
    })
}) // DONE