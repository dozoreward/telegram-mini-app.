const { Bot } = require("grammy");

// Replace with your token
// const bot = new Bot("YOUR_BOT_TOKEN");

// Create a placeholder bot for structure
const bot = {
    command: (cmd, callback) => {
        console.log(`Registered command: ${cmd}`);
    },
    start: () => {
        console.log("Bot started...");
    }
};

bot.command("start", (ctx) => {
    // ctx.reply("Yo! Welcome to Cyber Chausar 🎲. Click 'Play' to get that bread! 🍞");
    console.log("Start command received");
});

bot.command("play", (ctx) => {
   // ctx.reply("Launching Game...");
   console.log("Play command received");
});

bot.start();
