const Canvas = require('canvas')
const Discord = require('discord.js')
const client = require('../index')
const guild = require('../models/guild')
const { registerFont } = require('canvas')
const user = require('../models/user')
registerFont('./Poppins-Regular.ttf', { family: 'Poppins-Regular' })
registerFont('./Poppins-SemiBold.ttf', { family: 'Poppins-Bold' })

// Event (Guild Member Join) \\
client.on('guildMemberAdd', async member => {
  guild.findOne({ guildId: member.guild.id }, async (err, data) => {
    if (data.welcomeChannel) {
    // Channel For Testing \\
      const welcomeChannel = client.channels.cache.get(data.welcomeChannel)
      if (!welcomeChannel) return

      const canvas = Canvas.createCanvas(1080, 400)
      const ctx = canvas.getContext('2d')

      const BackgroundRadius = '5' // 50 | 0 if u want no rounded background | 50 if u want a very rounded background
      const BackGroundImg = 'https://pwr.lol/img/powerbot_welcome_banner.jpg'
      const AttachmentName = 'welcome.png'
      const Username = member.user.username
      const DrawLayerColor = '#000000'
      const DrawLayerOpacity = '0.4'
      const BoxColor = '#8d6edb' // Lvl and REP Box COlor 4b04a7
      const LevelBarFill = '#f53638' //
      const LevelBarBackground = '#0d0d0d'
      const BarRadius = '5'

      // BackGround
      ctx.beginPath()
      ctx.moveTo(0 + Number(BackgroundRadius), 0)
      ctx.lineTo(0 + 1080 - Number(BackgroundRadius), 0)
      ctx.quadraticCurveTo(0 + 1080, 0, 0 + 1080, 0 + Number(BackgroundRadius))
      ctx.lineTo(0 + 1080, 0 + 400 - Number(BackgroundRadius))
      ctx.quadraticCurveTo(
        0 + 1080,
        0 + 400,
        0 + 1080 - Number(BackgroundRadius),
        0 + 400
      )

      ctx.lineTo(0 + Number(BackgroundRadius), 0 + 400)
      ctx.quadraticCurveTo(0, 0 + 400, 0, 0 + 400 - Number(BackgroundRadius))
      ctx.lineTo(0, 0 + Number(BackgroundRadius))
      ctx.quadraticCurveTo(0, 0, 0 + Number(BackgroundRadius), 0)
      ctx.closePath()
      ctx.clip()
      ctx.fillStyle = '#000000'
      ctx.fillRect(0, 0, 1080, 400)
      const background = await Canvas.loadImage(BackGroundImg)
      ctx.drawImage(background, 0, 0, 1080, 400)
      ctx.restore()
      // BackGround

      // RoundedBox Function
      function RoundedBox (ctx, x, y, width, height, radius) {
        ctx.beginPath()
        ctx.moveTo(x + radius, y)
        ctx.lineTo(x + width - radius, y)
        ctx.quadraticCurveTo(x + width, y, x + width, y + radius)
        ctx.lineTo(x + width, y + height - radius)
        ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height)
        ctx.lineTo(x + radius, y + height)
        ctx.quadraticCurveTo(x, y + height, x, y + height - radius)
        ctx.lineTo(x, y + radius)
        ctx.quadraticCurveTo(x, y, x + radius, y)
        ctx.closePath()
      }
      // RoundedBox Function

      // Avatar
      const avatar = await Canvas.loadImage(member.user.displayAvatarURL({ dynamic: true, format: 'png' }))
      ctx.save()
      RoundedBox(ctx, 70, 90, 180, 180, 100)
      ctx.strokeStyle = '#BFC85A22'// Invisible Color IDK?
      ctx.stroke()
      ctx.clip()
      ctx.drawImage(avatar, 70, 90, 180, 180)
      ctx.restore()
      // Avatar

      // Username
      ctx.save()
      ctx.textAlign = 'left'
      ctx.fillStyle = '#ffffff'
      ctx.shadowColor = '#f53638'
      ctx.shadowBlur = 5
      ctx.shadowOffsetX = 1
      ctx.shadowOffsetY = 1
      ctx.font = '42px "Poppins-Bold"'
      ctx.fillText(`${Username}`, 390, 130)
      ctx.restore()
      // Username

      // Guild Name
      ctx.save()
      ctx.textAlign = 'left'
      ctx.fillStyle = '#ffffff'
      ctx.shadowColor = '#f53638'
      ctx.shadowBlur = 5
      ctx.shadowOffsetX = 1
      ctx.shadowOffsetY = 1
      ctx.font = '34px "Poppins-Bold"'
      ctx.fillText(`Welcome To: ${member.guild.name}`, 390, 185)
      ctx.restore()
      // Rank Name

      // Member Count
      const memberCount = `You Are The ${member.guild.memberCount}th Member!`
      ctx.fillStyle = '#ffffff'
      ctx.globalAlpha = 1
      ctx.font = '30px "Poppins-Bold"'
      ctx.fillText(memberCount, 390, 260)

      // Send
      const attachment = new Discord.MessageAttachment(canvas.toBuffer(), AttachmentName)
      welcomeChannel.send({ files: [attachment] })
    }
  })
  const userProfile = await user.findOne({ guildID: member.guild.id, userID: member.user.id })
  if (!userProfile) {
    const newUser = await user.create({
      userID: member.user.id,
      guildID: member.guild.id,
      coins: 1000,
      bank: 0
    })
    newUser.save()
    console.log(`Created A Profile For ${member.user.tag}`)
  }
})
