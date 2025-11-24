const { EmbedBuilder } = require('discord.js');
const { getUser } = require('./../context/index')

module.exports = async (msg, args) => {
    const userId = msg.author.id;
    const user = await getUser(userId); // sesuaikan sama class user kamu

    if (!user) {
      return msg.reply("Kamu belum terdaftar. Gunakan command lain dulu.");
    }

    console.log(user)

    // Ambil data
    const rods = user.inventory.rods || [];
    const baits = user.inventory.baits || {};
    const fishes = user.inventory.fish || {};
    const ingredients = user.inventory.ingredients || {};

    const equippedRod = user.equippedRod || null;
    const equippedBait = user.equippedBait || null;

    // Format rod list
    const rodList = rods.length
      ? rods
          .map(r =>
            r === equippedRod
              ? `• **${r}** *(equipped)*`
              : `• ${r}`
          )
          .join("\n")
      : "_Tidak punya rod_";

    // Format bait list
    const baitKeys = Object.keys(baits);
    const baitList = baitKeys.length
      ? baitKeys
          .map(b =>
            b === equippedBait
              ? `• **${b}** — ${baits[b]}x *(equipped)*`
              : `• ${b} — ${baits[b]}x`
          )
          .join("\n")
      : "_Tidak punya bait_";

    // Format fish list
    const fishKeys = Object.keys(fishes);
    const fishList = fishKeys.length
      ? fishKeys.map(f => `• ${f} — ${fishes[f]}x`).join("\n")
      : "_Tidak punya ikan_";

    const ingredientKeys = Object.keys(ingredients)
    const ingredientList = ingredientKeys.length
      ? ingredientKeys.map(i => `• ${i} — ${ingredients[i]}x`).join('\n')
      : "_Tidak punya bahan_";

    // Embed
    const embed = new EmbedBuilder()
      .setColor("#4aa3ff")
      .setTitle(`🎒 Inventory — ${msg.author.username}`)
      .setThumbnail(msg.author.displayAvatarURL())
      .addFields(
        {
          name: "🎣 Rod",
          value: rodList,
          inline: false
        },
        {
          name: "🪱 Bait",
          value: baitList,
          inline: false
        },
        {
          name: "🐟 Fish",
          value: fishList,
          inline: false
        },
        {
          name: '📦 Ingredients',
          value: ingredientList,
          inline: false
        }
      )
      .setFooter({ text: "Gunakan command !equip rod/bait untuk memakai item." });

    msg.reply({ embeds: [embed] });
  }