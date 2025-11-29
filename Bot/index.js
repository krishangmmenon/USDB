const { Client, GatewayIntentBits } = require("discord.js");
const fetch = require("node-fetch");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

// HANDLE NORMAL MESSAGES (URL detection)

client.on("messageCreate", async (message) => {
  if (message.author.bot) return;

  const text = message.content.trim();
  const urlRegex = /(https?:\/\/[^\s]+)/gi;
  const match = text.match(urlRegex);

  if (!match) return;

  const longUrl = match[0];

  await message.reply(`Generating a short URL for: ${longUrl}`);

  try {
    const response = await fetch("http://localhost:4000/api/shorten", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url: longUrl }),
    });

    const data = await response.json();
    return message.reply(`Short ID: ${data.shortId}`);
  } catch (err) {
    console.error(err);
    return message.reply("Something went wrong creating the short URL.");
  }
});

// HANDLE SLASH COMMANDS

client.on("interactionCreate", async (interaction) => {
  if (!interaction.isCommand()) return;

  if (interaction.commandName === "create") {
    const url = interaction.options.getString("url");

    try {
      const response = await fetch("http://localhost:4000/api/shorten", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });

      const data = await response.json();
      return interaction.reply(`Short URL ID: ${data.shortId}`);
    } catch (err) {
      console.error(err);
      return interaction.reply("Couldn't shorten the URL.");
    }
  }
});

client.login(process.env.TOKEN);
