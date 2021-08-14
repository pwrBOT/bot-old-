require('dotenv').config()

const { DisTube } = require("distube")
const Discord = require('discord.js')
const mongoose = require('mongoose')
const client = new Discord.Client({
  intents: 32767
})
module.exports = client

// Discord-XP
const Levels = require('discord-xp')
Levels.setURL(process.env.mongooseConnectionString)

// Discord-Together
const { DiscordTogether } = require('discord-together')
client.discordTogether = new DiscordTogether(client)

// Global Variables
client.commands = new Discord.Collection()
client.slashCommands = new Discord.Collection()
client.config = require('./config.json')
client.distube = new DisTube(client, {
  searchSongs: 10,
  leaveOnFinish: false,
  leaveOnEmpty: true,
  emptyCooldown: 0,
  updateYouTubeDL: false
})
client.queue = new Map()
client.emotes = client.config.emoji

// Initializing the project
require('./handler')(client)

client.login(process.env.token)

mongoose.set('useCreateIndex', true)
mongoose.connect('mongodb://bot:SuperSafePassword@mongo.slnt.dev/bot', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
  useFindAndModify: false
})
const db = mongoose.connection

db.on('error', () => {
  console.log('connection error:')
})
db.once('open', function () {
  console.log('Mongo said: Yeehaaa - Im connected')
})

// LOGGING

client.on('ready', async () => {
  console.log(`Logged In As ${client.user.tag} Time To Out-Shine EVERYONE!`)
  console.log(`Session Started: ${new Date()}`)

  // Sending Embed To Dev Channel Saying The Bot Is Online
  const devChannel = await client.channels.cache.get('874853711049031740')

  const onlineEmbed = new Discord.MessageEmbed()
    .setColor('GREEN')
    .setAuthor(client.user.tag, client.user.displayAvatarURL({ dynamic: true }))
    .setDescription(`${client.user.tag} Is Now Online And Ready To Out-Shine EVERYONE!`)
    .setTimestamp()

  devChannel.send({ embeds: [onlineEmbed] })
})

client.on('error', () => {
  console.log('###################### ERROR ######################')
  console.log(`${error}`)
  console.log('###################################################')
})

client.on('shardDisconnect', () => {
  console.log('__________________________________________________')
  console.log('')
  console.log('Shard Closed')
  console.log('__________________________________________________')
})

// Music Bot Section

const status = queue => `Volume: \`${queue.volume}%\` | Filter: \`${queue.filter || 'Off'}\` | Loop: \`${queue.repeatMode ? queue.repeatMode === 2 ? 'All Queue' : 'This Song' : 'Off'}\` | Autoplay: \`${queue.autoplay ? 'On' : 'Off'}\``
client.distube
  .on('playSong', (queue, song) => queue.textChannel.send(
    `${client.emotes.play} | Playing \`${song.name}\` - \`${song.formattedDuration}\`\nRequested by: ${song.user}\n${status(queue)}`
    ))
  .on('addSong', (queue, song) => queue.textChannel.send(
        `${client.emotes.success} | Added ${song.name} - \`${song.formattedDuration}\` to the queue by ${song.user}`
  ))
  .on('playList', (message, queue, playlist, song) => message.channel.send(
        `${client.emotes.play} | Play \`${playlist.title}\` playlist (${playlist.total_items} songs).\nRequested by: ${song.user}\nNow playing \`${song.name}\` - \`${song.formattedDuration}\`\n${status(queue)}`
  ))
  .on('addList', (message, queue, playlist) => message.channel.send(
        `${client.emotes.success} | Added \`${playlist.title}\` playlist (${playlist.total_items} songs) to queue\n${status(queue)}`
  ))
// DisTubeOptions.searchSongs = true
  .on('searchResult', (message, result) => {
    let i = 0
    message.channel.send(`**Choose an option from below**\n${result.map(song => `**${++i}**. ${song.name} - \`${song.formattedDuration}\``).join('\n')}\n*Enter anything else or wait 60 seconds to cancel*`)
  })
// ______________________________________________________
// DisTubeOptions.searchSongs = true
// ______________________________________________________
  .on('searchCancel', message => message.channel.send('The Search Has Been Canceled'))
  .on('searchInvalidAnswer', message => message.channel.send('Invalid Option/Answer'))
  .on('searchNoResult', message => message.channel.send('There Was No Results For This Song Name'))

  .on('error', (textChannel, e) => {
    console.error(e)
  })
  .on('searchDone', () => console.log('Song Search Done'))
  .on('finish', queue => queue.textChannel.send('The Current Queue Is Finished!'))
  .on('finishSong', queue => console.log('Finished The Song!'))
  .on('disconnect', queue => queue.textChannel.send('👋 Disconnected! 👋'))
  .on('empty', queue => queue.textChannel.send('The Voice Channel Is Currently Empty So I Am Going To Leave It in **30 Seconds**'))

console.log('Bottom of index.js')
