require('dotenv').config();
const { Client, GatewayIntentBits } = require('discord.js');

// Create a new Discord client with the required intents.
const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

client.once('ready', () => {
  console.log(`Ready! Logged in as ${client.user.tag}`);
});

client.on('guildMemberAdd', (member) => {
  // Greet a member when they join the server.
  const channel = member.guild.systemChannel;
  if (channel) {
    channel.send(`Welcome to the server, <@${member.id}>! Feel free to say hello.`);
  } else {
    console.log(`New member joined: ${member.user.tag}`);
  }
});

client.on('guildMemberRemove', (member) => {
  // Say goodbye when a member leaves the server.
  const channel = member.guild.systemChannel;
  if (channel) {
    channel.send(`<@${member.id}> has left the server. Goodbye!`);
  } else {
    console.log(`Member left: ${member.user.tag}`);
  }
});

client.on('messageCreate', (message) => {
  // Ignore messages from bots.
  if (message.author.bot) return;

  if (message.content === '!ping') {
    message.reply('Pong!');
  }
});

client.login(process.env.BOT_TOKEN);
