const { Pagination } = require('pagination.djs');
const items = require('./../data/newitems.json');

const rarityIcon = {
  common: "⚪",
  uncommon: "🟢",
  rare: "🔵",
  ultra_rare: "🟣",
  "ultra rare": "🟣"
};

function makeId(name) {
  return name.toLowerCase().replace(/\s+/g, "_");
}

module.exports = async (msg) => {
  const pagination = new Pagination(msg);

  pagination.setTitle('🛒 Fishing Shop'); 
  pagination.setDescription('Daftar item yang tersedia di shop.');
  pagination.setColor('#ffd700'); // GOLD WARNA MAHAL
  pagination.setFooter({ text: 'Luxury Fishing Shop' });
  pagination.setTimestamp();

  let allFields = [];

  // ========= RODS ==========
  allFields.push({
    name: '🎣 **RODS**',
    value: '──────────────────────────────',
    inline: false
  });

  for (const [name, rod] of Object.entries(items.rods)) {
    const refund = rod.baitRefundChance
      ? `\n🔁 **Bait Refund:** ${(rod.baitRefundChance * 100)}%`
      : "";

    allFields.push({
      name: `🎣 **${name}**`,
      value:
        `💰 **Price:** ${rod.price}\n` +
        `🏷️ **ID:** ${makeId(name)}\n` +
        `📏 **Size Rates:**\n` +
        `• Tiny: ${rod.sizeWeight.tiny}%\n` +
        `• Small: ${rod.sizeWeight.small}%\n` +
        `• Medium: ${rod.sizeWeight.medium}%\n` +
        `• Large: ${rod.sizeWeight.large}%\n` +
        `• Huge: ${rod.sizeWeight.huge}%` +
        refund,
      inline: false
    });
  }

  // ========= CRATES ==========
  allFields.push({
    name: '📦 **CRATES**',
    value: '──────────────────────────────',
    inline: false
  });

  for (const [name, crate] of Object.entries(items.crates)) {
    const rate = crate.rarityRates;

    allFields.push({
      name: `📦 **${name}**`,
      value:
        `💰 **Price:** ${crate.price}\n\n` +
        `🏷️ **ID:** ${makeId(name)}\n` +
        `🎁 **Rarity Rates:**\n` +
        `${rarityIcon.common} Common: ${(rate.common * 100).toFixed(0)}%\n` +
        `${rarityIcon.uncommon} Uncommon: ${(rate.uncommon * 100).toFixed(0)}%\n` +
        `${rarityIcon.rare} Rare: ${(rate.rare * 100).toFixed(0)}%\n` +
        `${rarityIcon.ultra_rare} Ultra Rare: ${(rate.ultra_rare * 100).toFixed(0)}%`,
      inline: false
    });
  }

  // ADD ALL FIELDS
  pagination.addFields(allFields);

  // AUTO SPLIT PAGES
  pagination.paginateFields(true);

  pagination.render();
};
