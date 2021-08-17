const mongoose = require('mongoose')


// Currency Items
const Item = new mongoose.Schema({
  name: { type: String, required: true },
  aliases: { type: Array, default: [] },
  description: String,
  cost: { type: Number, required: true }
})

// Currency
const Currency = new mongoose.Schema({
  coins: { type: Number, default: 1000 },
  bank: { type: Number },
  streak: { type: Number },
  lotteryTickets: { type: Number },
  lotteryWins: { type: Number }
})

const Info = new mongoose.Schema({
  kicks: Number,
  mutes: Number,
  messages: Number,
  commandsRan: Number
})

const userSchema = new mongoose.Schema({
  guildId: { type: String, require: true, unique: false },
  userId: { type: String, require: true, unique: false },
  currency: Currency,
  info: [Info]
})

const model = mongoose.model('UserData', userSchema)

module.exports = model
