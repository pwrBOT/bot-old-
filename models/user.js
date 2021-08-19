const mongoose = require('mongoose')

module.exports = mongoose.model('guild_users', new mongoose.Schema({
  // _id: mongoose.Schema.Types.ObjectId,
  guildId: String,
  userId: String,
  currency: {
    coins: { type: Number, default: 1000 },
    bank: { type: Number },
    streak: { type: Number },
    lotteryTickets: { type: Number },
    lotteryWins: { type: Number }
  },
  info: {
    kicks: Number,
    mutes: Number,
    messages: Number,
    commandsRan: Number
  }
}))

// TODO? Currency Items
// const Item = new mongoose.Schema({
//   name: { type: String, required: true },
//   aliases: { type: Array, default: [] },
//   description: String,
//   cost: { type: Number, required: true }
// })
