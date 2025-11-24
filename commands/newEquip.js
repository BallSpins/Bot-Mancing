const { getUser, save } = require('./../context/index')
const items = require('./../data/newitems.json');

function makeId(name) {
  return name.toLowerCase().replace(/\s+/g, "_");
}

function toDisplayName(id) {
  return id
    .split("_")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

// ================== EQUIP ROD ==================
const equipRod = (msg, args) => {
  const user = getUser(msg.author.id);

  // args = ["rod", "dark_carbon_fiber_rod"]
  const raw = args[0]; // langsung ambil argumen kedua saja
  const id = toDisplayName(raw)

  if (!id) return msg.reply("Gunakan: !equip rod <rod_name>");

  if (!user.inventory.rods.includes(id)) {
    return msg.reply(`Kamu tidak punya rod **${id}**.`);
  }

  user.equippedRod = id;
  save();

  return msg.reply(`Rod **${id}** berhasil dipakai!`);
};


// ================== EQUIP BAIT ==================
const equipBait = (msg, args) => {
  const user = getUser(msg.author.id);

  const raw = args[0];
  const id = toDisplayName(raw)

  if (!id) return msg.reply("Gunakan: !equip bait <bait_name>");

  const amountOwned = user.inventory.baits[id] || 0;
  if (amountOwned <= 0) {
    return msg.reply(`Kamu tidak punya bait **${id}**.`);
  }

  user.equippedBait = id;
  save();

  return msg.reply(`Bait **${id}** berhasil dipakai!`);
};

module.exports = { equipRod, equipBait };
