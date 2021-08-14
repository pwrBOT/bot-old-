require('dotenv').config()
const fetch = require('node-fetch')
const { MessageEmbed } = require('discord.js')

module.exports = {
  name: 'together',
  description: 'Can do many things such as watch youtube together!',
  options: [{
    name: 'type',
    type: 'STRING',
    description: 'What would you like to do?',
    required: true,
    choices: [{
      name: 'Youtube',
      value: '755600276941176913'
    },
    {
      name: 'Poker',
      value: '755827207812677713'
    },
    {
      name: 'Schach',
      value: '832012774040141894'
    },
    {
      name: 'Betrayal.io',
      value: '773336526917861400'
    },
    {
      name: 'Fischen',
      value: '814288819477020702'
    },
    {
      name: 'Chess',
      value: '832012774040141894'
    }
    ]
  }],
  category: 'fun',
  slash: true,
  friendsonly: true,
  clientPermissions: ['CREATE_INSTANT_INVITE'],
  cooldown: 10,

  run: async (client, interaction, args) => {
    const type = interaction.options.get('type').value
    try {
      if (!interaction.member.voice.channel.id) {
        return await interaction.editReply({
          embeds: [
            new MessageEmbed()
              .setColor('RED')
              .setAuthor('You need to be in a voice channel for this command to work!', interaction.user.displayAvatarURL())
          ],
          ephemeral: true
        })
      }
    } catch (error) {
      console.log(error)
      return await interaction.editReply({
        embeds: [
          new MessageEmbed()
            .setColor('RED')
            .setAuthor('ERROR', interaction.user.displayAvatarURL())
        ],
        ephemeral: true
      })
    }

    try {
      await fetch(`https://discord.com/api/v8/channels/${interaction.member.voice.channel.id}/invites`, {
        method: 'POST',
        body: JSON.stringify({
          max_age: 86400,
          max_uses: 0,
          target_application_id: type,
          target_type: 2,
          temporary: false,
          validate: null
        }),
        headers: {
          Authorization: `Bot ${process.env.token}`,
          'Content-Type': 'application/json'
        }
      })
        .then(res => res.json())
        .then(invite => {
          const invitelink = `https://discord.com/invite/${invite.code}`
          return interaction.editReply({
            content: `${invitelink}`
          })
        })
    } catch (err) {
      console.log(err)
    }
  }
}
