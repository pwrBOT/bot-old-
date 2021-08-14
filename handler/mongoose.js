require('dotenv').config()
const { mongooseConnectionString } = process.env.mongooseConnectionString
const mongoose = require('mongoose')

module.exports = async () => {
  if (!mongooseConnectionString) return

  await mongoose.connect(mongooseConnectionString, {
    useFindAndModify: true,
    useUnifiedTopology: true
  })

  console.log('Connected to the database!')
}
