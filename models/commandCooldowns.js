const mongoose = require('mongoose')

const schema = new mongoose.Schema({
  userId: String,
  cmd: String,
  time: Number,
  cooldown: Number
})

module.exports = mongoose.model('cooldown', schema)
