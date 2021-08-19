const mongoose = require('mongoose')

module.exports = mongoose.model('guild_settings', new mongoose.Schema({
  // _id: mongoose.Schema.Types.ObjectId,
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

  // Lottery
  tickets: Number,
  members: Array,
  pot: Number

  // Event
  // eventId: Number,
  // eventChannel: String,
  // eventTitle: String,
  // eventDescription: String,
  // eventDate: Date,
  // eventTime: String,
  // eventDuration: Number,
  // eventPic: String,
  // eventAccepted: String,
  // eventDeclined: String,
  // eventTentative: String,ch
}))
