const { Discord, MessageEmbed, client } = require('discord.js')
const moment = require('moment')
const branding = require('../../config.json').branding

module.exports = {
  name: 'createevent',
  aliases: [''],
  description: 'Create an Event for your Team or the community. Like Meetings, Streams, ...!',
  options: [
    { name: 'eventtitle', type: 'STRING', description: 'Whats the name of the event?', required: true },
    { name: 'description', type: 'STRING', description: 'Event description', required: true },
    { name: 'eventstart', type: 'STRING', description: 'When does the event start? DD/MM/JJJJ h:mm am/pm', required: true },
    { name: 'eventend', type: 'STRING', description: 'When does the event end? DD/MM/JJJJ h:mm am/pm', required: true }
  ],

  run: async (client, interaction, args) => {
    const eventTitle = args[0]
    const eventDescription = args[1]
    const eventStart = moment(args[2]).format('MMM Do YY, h:mm a')
    const eventEnd = moment(args[3]).format('MMM Do YY, h:mm a')

    const eventDuration = moment(eventEnd).format('h:mm a') - moment(eventStart).format('h:mm a')

    const embed = new MessageEmbed()
	        .setTitle(`${eventTitle}`)
	        .setURL('')
        	.setDescription(`${eventDescription}`)
        	.setThumbnail('https://pwr.lol/img/bot_logo.jpg')
      .setColor('#0054ff')
        	.addFields(
        		{ name: 'Start:', value: `${eventStart}`, inline: true },
        		{ name: 'End:', value: `${eventEnd}`, inline: true },
        		{ name: 'Duration', value: `${eventDuration} h`, inline: true }
        	)
        	.setImage('https://pwr.lol/img/event.jpg')
        	.setTimestamp()
        	.setFooter(`${branding}`)

    interaction.editReply({ embeds: [embed] })
  }
}
