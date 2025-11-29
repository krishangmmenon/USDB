require("dotenv").config();
const { REST, Routes } = require("discord.js");

const commands = [
  {
    name: "create",
    description: "Creates a new short new URL",
  },
];

const rest = new REST({ version: "10" }).setToken(process.env.TOKEN);

(async () => {
  try {
    console.log("Started refreshing application (/) commands.");
    await rest.put(Routes.applicationCommands("1441108417795326082"), {
      body: commands,
    });

    console.log("Successfully reloaded application (/) commands.");
  } catch (error) {
    console.error(error);
  }
})();
