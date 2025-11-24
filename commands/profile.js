const { EmbedBuilder } = require('discord.js');
const { getUser } = require('./../context/index');
const items = require('./../data/newitems.json');

// --- UTIL ---
function makeId(name) {
  return name.toLowerCase().replace(/\s+/g, "_");
}

function xpNeeded(level) {
  return Math.floor(200 * Math.pow(2.1, level));
}

module.exports = async (msg) => {
  const user = getUser(msg.author.id);

  // =============================
  //        EQUIPPED ROD
  // =============================
  const rodEntries = Object.entries(items.rods);
  const equippedRod = rodEntries.find(([name]) => makeId(name) === user.equippedRod)
                    || rodEntries[0]; 

  const equippedRodName = equippedRod ? equippedRod[0] : "None";

  // =============================
  //        INVENTORY RODS
  // =============================
  const invRods = user.inventory.rods.map(id => {
    const match = rodEntries.find(([name]) => makeId(name) === id);
    return match ? match[0] : id;
  }).join(', ') || "Kosong";

  // =============================
  //        INVENTORY ITEMS (crate rewards)
  // =============================
  const invItems = Object.entries(user.inventory.items || {})
    .map(([id, qty]) => `${id} x${qty}`)
    .join(', ') || "Kosong";

  // =============================
  //           EMBED
  // =============================
  const embed = new EmbedBuilder()
    .setTitle(`🎣 Profil ${msg.author.username}`)
    .setColor('#00aaff')
    .setDescription(
      `**Level:** ${user.level}\n` +
      `**XP:** ${user.xp}/${xpNeeded(user.level)}\n` +
      `**Balance:** ${user.balance} coins\n\n` +

      `**🎣 Equipped Rod:**\n${equippedRodName}\n\n` +

      `**🪵 Rods:**\n${invRods}\n\n` +

      `**📦 Inventory Items:**\n${invItems}`
    )
    .setTimestamp();

  msg.channel.send({ embeds: [embed] });
};
