const Levels = require('discord-xp')
const Canvas = require('canvas')
const Discord = require('discord.js')

const { registerFont } = require('canvas')
registerFont('./Poppins-Regular.ttf', { family: 'Poppins-Regular' })
registerFont('./Poppins-SemiBold.ttf', { family: 'Poppins-Bold' })

module.exports = {
  name: 'rank',
  aliases: ['level', 'xp'],
  description: 'shows a player there xp and level',
  options: [{ name: 'target', type: 'USER', description: 'Whose rank card you want to see', required: false }],

  run: async (client, interaction, args) => {
    let target

    if (args[0]) {
      target = interaction.guild.members.cache.get(args[0])
    } else target = interaction.guild.members.cache.get(interaction.user.id)

    const user = await Levels.fetch(target.id, interaction.guild.id, true) // Selects the target from the database.

    //   //BADGES FUNCTION
    //   const badges = [1, 8];
    //   for (let i = badges[0]; i <= badges[1]; i++) client[`badge${i}`] = null;
    //   setBadge = function (variable, value) {
    //     if (Number(variable) > 0 && Number(variable) < 10) {
    //       if (Number(variable) === 1) client.badge1 = value;
    //       if (Number(variable) === 2) client.badge2 = value;
    //       if (Number(variable) === 3) client.badge3 = value;
    //       if (Number(variable) === 4) client.badge4 = value;
    //       if (Number(variable) === 5) client.badge5 = value;
    //       if (Number(variable) === 6) client.badge6 = value;
    //       if (Number(variable) === 7) client.badge7 = value;
    //       if (Number(variable) === 8) client.badge8 = value;
    //       if (Number(variable) === 9) client.badge9 = value;
    //       return client;
    //     }
    //   }
    //   //BADGES FUNCTION

    const member = interaction.guild.members.cache.get(args[0]) || interaction.member // Get User
    const canvas = Canvas.createCanvas(1080, 400)
    const ctx = canvas.getContext('2d')

    const BackgroundRadius = '10' // 50 | 0 if u want no rounded background | 50 if u want a very rounded background
    const BackGroundImg = 'https://pwr.lol/img/powerbot_rankcard.jpg'
    const AttachmentName = 'rank.png'
    const Username = member.user.username
    const DrawLayerColor = '#000000'
    const DrawLayerOpacity = '0.4'
    const BoxColor = '#8d6edb' // Lvl and REP Box COlor 4b04a7
    const LevelBarFill = '#f53638' //
    const LevelBarBackground = '#0d0d0d'
    const Rank = `${user.position}`
    const TextReputation = `Level: ${user.level}`
    const BarRadius = '5'
    const TextXpNeded = '{current}/{needed}'
    const CurrentXP = `${user.xp}`
    const NeededXP = Levels.xpFor(user.level + 1)
    const TextEXP = `${NeededXP - CurrentXP} XP To Level ${user.level + 1}`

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
    RoundedBox(ctx, 40 + 30, 30, 180, 180, 100)
    ctx.strokeStyle = '#BFC85A22'// Invisible Color IDK?
    ctx.stroke()
    ctx.clip()
    ctx.drawImage(avatar, 40 + 30, 30, 180, 180)
    ctx.restore()
    // Avatar

    // Reputation
    ctx.save()
    RoundedBox(ctx, 40 + 30, 240, 180, 50, 5)
    ctx.strokeStyle = '#BFC85A22'
    ctx.stroke()
    ctx.clip()
    ctx.globalAlpha = '1'
    ctx.fillRect(40 + 30, 30 + 180 + 30, 180, 50, 50)
    ctx.globalAlpha = 1
    ctx.fillStyle = '#ffffff'
    ctx.shadowColor = '#f53638'
    ctx.shadowBlur = 20
    ctx.shadowOffsetX = 1
    ctx.shadowOffsetY = 1
    ctx.font = '24px "Poppins-Bold"'
    ctx.textAlign = 'center'
    ctx.fillText(TextReputation, 160, 265)
    ctx.restore()
    // Reputation

    // EXP
    ctx.save()
    RoundedBox(ctx, 20 + 30, 325, 220, 50, 5)
    ctx.strokeStyle = '#BFC85A22'
    ctx.stroke()
    ctx.clip()
    ctx.globalAlpha = '1'
    ctx.fillRect(20 + 30, 30 + 180 + 30 + 50 + 30, 250, 60)
    ctx.globalAlpha = 1
    ctx.fillStyle = '#ffffff'
    ctx.shadowColor = '#f53638'
    ctx.shadowBlur = 10
    ctx.shadowOffsetX = 1
    ctx.shadowOffsetY = 1
    ctx.font = '20px "Poppins-Bold"'
    ctx.textAlign = 'center'
    ctx.fillText(TextEXP, 160, 355)
    ctx.restore()
    // EXP

    // ctx.save()
    // ctx.textAlign = "left";
    // ctx.fillStyle = "#ffffff";
    // ctx.shadowColor = '#000000';
    // ctx.font = '15px "Poppins-Bold"'
    // ctx.fillText(member.user.username, 390, 200);
    // ctx.restore()

    // Username
    ctx.save()
    ctx.textAlign = 'left'
    ctx.fillStyle = '#ffffff'
    ctx.shadowColor = '#f53638'
    ctx.shadowBlur = 5
    ctx.shadowOffsetX = 1
    ctx.shadowOffsetY = 1
    ctx.font = '42px "Poppins-Bold"'
    ctx.fillText(Username, 390, 130)
    ctx.restore()
    // Username

    // Rank
    ctx.save()
    ctx.textAlign = 'right'
    ctx.fillStyle = '#ffffff'
    ctx.shadowColor = '#f53638'
    ctx.shadowBlur = 5
    ctx.shadowOffsetX = 1
    ctx.shadowOffsetY = 1
    ctx.font = '60px "Poppins-Bold"'
    ctx.fillText('#' + Rank, canvas.width - 50 - 5, 130)
    ctx.restore()
    // Rank

    // Guild Name
    ctx.save()
    ctx.textAlign = 'left'
    ctx.fillStyle = '#ffffff'
    ctx.shadowColor = '#f53638'
    ctx.shadowBlur = 5
    ctx.shadowOffsetX = 1
    ctx.shadowOffsetY = 1
    ctx.font = '34px "Poppins-Bold"'
    ctx.fillText(`${interaction.guild.name}`, 390, 185)
    ctx.restore()
    // Rank Name

    // Level Bar
    ctx.save()
    RoundedBox(ctx, 390, 225, 660, 50, Number(BarRadius))
    ctx.strokeStyle = '#BFC85A22'
    ctx.stroke()
    ctx.clip()
    ctx.fillStyle = LevelBarBackground
    ctx.globalAlpha = '0.2'
    ctx.fillRect(390, 225, 660, 50, 50)
    ctx.restore()

    const percent = (100 * CurrentXP) / NeededXP
    const progress = (percent * 660) / 100

    ctx.save()
    RoundedBox(ctx, 390, 225, progress, 50, Number(BarRadius))
    ctx.strokeStyle = '#BFC85A22'
    ctx.stroke()
    ctx.clip()
    ctx.fillStyle = LevelBarFill
    ctx.globalAlpha = '0.5'
    ctx.fillRect(390, 225, progress, 50, 50)
    ctx.restore()

    const latestXP = Number(CurrentXP) - Number(NeededXP)
    const textXPEdited = TextXpNeded
      .replace(/{needed}/g, NeededXP)
      .replace(/{current}/g, CurrentXP)
      .replace(/{latest}/g, latestXP)
    ctx.textAlign = 'center'
    ctx.fillStyle = '#ffffff'
    ctx.globalAlpha = 1
    ctx.font = '30px "Poppins-Bold"'
    ctx.fillText(
      textXPEdited,
      730,
      260
    )
    // Level Bar

    // Send AttachMent(Background)
    const attachment = new Discord.MessageAttachment(canvas.toBuffer(), AttachmentName)
    interaction.editReply({ files: [attachment] })
    // Send AttachMent(Background)
  }
}
