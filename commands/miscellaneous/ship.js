const Discord = require('discord.js')
const Canvas = require('canvas')

module.exports = {
    name: 'ship',
    cooldown: 25,
    description: 'Shows the love percentage between you and someone else',

    run: async (client, message, args) => {
        const target = message.mentions.users.first()

        if (!target) return message.channel.send(`Please mention someone to ship!`)
        if (target.id === message.author.id) return message.channel.send(`Please mention someone other than yourself!`)

        const canvas = Canvas.createCanvas(700, 250)
        const ctx = canvas.getContext('2d')
        
        const attachmentName = 'ship.png'

        const bg = await Canvas.loadImage('https://discordjs.guide/assets/canvas-plain.078bfbd1.png')
        ctx.drawImage(bg, 0, 0, canvas.width, canvas.height)

        const avatar = await Canvas.loadImage(message.author.displayAvatarURL( { format: 'png' } ))
        ctx.drawImage(avatar, 100, 25, 200, 200)

        const targetAvatar = await Canvas.loadImage(target.displayAvatarURL( { format: 'png' } ))
        ctx.drawImage(targetAvatar, 400, 25, 200, 200)

        const heart = await Canvas.loadImage('https://cdn.discordapp.com/attachments/877748059231109190/877748128655233094/heart.png')
        const brokenHeart = await Canvas.loadImage('https://cdn.discordapp.com/attachments/877748059231109190/877748127757635666/brokenHeart.png')
        const random = Math.floor(Math.random() * 99) + 1

        if (random >= 50) {
            ctx.drawImage(heart, 275, 60, 150, 150)
            const image = new Discord.MessageAttachment(canvas.toBuffer(), attachmentName)
            const embed = new Discord.MessageEmbed()
                .setTitle("Love Calculator")
                .setDescription(`**${message.author.username}** + **${target.username}** = **${random}%**`)
                .setImage(image)
                .setColor('PINK')
            return message.channel.send({ embeds: [embed] })
        } else {
            ctx.drawImage(brokenHeart, 275, 60, 150, 150)
            const image = new Discord.MessageAttachment(canvas.toBuffer(), attachmentName);
            const embed = new Discord.MessageEmbed()
                .setTitle("Love Calculator")
                .setDescription(`${message.author.username} + ${target.username} = ${random}%`)
                .setImage(image)
                .setColor('RED')
            return message.channel.send({ embeds: [embed] })
        }
    }
}