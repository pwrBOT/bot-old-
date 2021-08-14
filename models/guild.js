const mongo = require('mongoose')

module.exports = mongo.model('Guild_Config', new mongo.Schema({
  guildId: String,
  cmds: Array,
  prefix: String,
  language: String,
  welcomeChannel: String,
  goodbyeChannel: String,
  levelChannel: String,
  ticketParent: String,
  memberRole: String,
  muteRole: String,
  autoRole: Boolean,
  antiCurse: Boolean,


  // Logging
    logsChannel: String,

    channelCreate: Boolean,
    channelDelete: Boolean,
    threadCreate: Boolean,
    threadDelete: Boolean,
    emojiCreate: Boolean,
    emojiDelete: Boolean,
    stickerCreate: Boolean,
    stickerDelete: Boolean,
    memberJoin: Boolean,
    memberLeave: Boolean,
    memberKick: Boolean,
    guildBanAdd: Boolean,
    guildBanRemove: Boolean,
    roleCreate: Boolean,
    roleDelete: Boolean,
    messageDelete: Boolean,
    messageUpdate: Boolean,
    messageDeleteBulk: Boolean,

    // Custom Commands
    triggers: Array,
}))
