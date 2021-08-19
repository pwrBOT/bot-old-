module.exports = {
  name: 'emojify',
  description: 'Make any sentence out of emoji\'s',
  cooldown: 20,

  run: async (client, message, args) => {
      if(!args) return message.channel.send(`What do you want me to emojify?`)
    let sentence = ''

    const chars = {
      char1: ':one:',
      char2: ':two:',
      char3: ':three:',
      char4: ':four:',
      char5: ':five:',
      char6: ':six:',
      char7: ':seven:',
      char8: ':eight:',
      char9: ':nine:',
      'char+': ':heavy_plus_sign:',
      'char-': ':heavy_minus_sign:',
      'char*': ':asterisk:',
      'char÷': ':heavy_division_sign:',
      'char#': ':hash:',
      'char!': ':exclamation:'
    }

    for (const e of args.join(' ')) {
      if (/([a-z])/gim.test(e)) sentence += `:regional_indicator_${e.toLowerCase()}:`
      else if (/\s/.test(e)) sentence += '<:DiscordBox:877511155919253615>'
      else if (/([1-9])/.test(e) || ['+', '-', '*', '#', '!', '÷'].includes(e)) sentence += chars[`char${e}`]
      else sentence += e
    }

    message.channel.send({content: sentence})
  }
}
