# Greeting-parrot

A beginner-friendly Discord bot using Node.js and discord.js v14.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create a `.env` file with your bot token.
   ```env
   BOT_TOKEN=andybugga...
   ```

3. Keep your bot token private and do not share it.

## Run the bot

```bash
node index.js
```

## Bot behavior

- Logs a ready message when the bot starts.
- Greets new members in the server's system channel when they join, mentioning them.
- Says goodbye in the system channel when a member leaves, mentioning them.
- Responds to `!ping` with `Pong!`.

## Notes

- Uses `GatewayIntentBits.Guilds`, `GatewayIntentBits.GuildMembers`, `GatewayIntentBits.GuildMessages`, and `GatewayIntentBits.MessageContent`.
- Make sure the bot has permission to read and send messages in your server.
- Keep your bot token private and do not share it.
