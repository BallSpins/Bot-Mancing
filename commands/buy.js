const { getUser, save } = require('./../context/index');
const items = require('./../data/newitems.json');

// ---------- UTIL ----------
function makeId(name) {
  return name.toLowerCase().replace(/\s+/g, "_");
}
function normalizeInput(input) {
  if (!input) return null; // FIX: biar ga error
  return input
    .replace(/([a-z])([A-Z])/g, "$1_$2")
    .replace(/[\s-]+/g, "_")
    .toLowerCase();
}
function findItem(obj, id) {
  if (!obj) return null;

  return Object.entries(obj)
    .map(([name, data]) => ({
      id: makeId(name),
      name,
      ...data
    }))
    .find(item => item.id === id);
}

module.exports = async (msg, args) => {
  const user = getUser(msg.author.id);

  // FIX: args kosong
  if (!args[0])
    return msg.reply("Gunakan: `!buy <item>`");

  const inputId = normalizeInput(args[0]); // sudah aman karena ada pengecek

  const rod   = findItem(items.rods,   inputId);
  const crate = findItem(items.crates, inputId);

  // ========== BUY ROD ==========
  if (rod) {
    const rodId = makeId(rod.name);

    if (user.balance < rod.price)
      return msg.reply("Saldo tidak cukup.");

    if (user.inventory.rods.includes(rodId))
      return msg.reply("Kamu sudah punya rod ini.");

    user.balance -= rod.price;
    user.inventory.rods.push(rodId);
    save();

    return msg.reply(`🎣 Kamu membeli **${rod.name}**!`);
  }

  // ========== BUY CRATE (auto-open) ==========
  // ========== BUY CRATE (auto-open bait only, multi reward) ==========
if (crate) {
  if (user.balance < crate.price)
    return msg.reply("Saldo tidak cukup.");

  user.balance -= crate.price;

  // Jumlah drop berdasarkan crate
  const dropCount = crate.name.toLowerCase().includes("normal") ? 3 : 5;
  const qtyPerItem = 3;

  // Fungsi ambil rarity berdasarkan rate
  function chooseRarity() {
    const roll = Math.random();
    let accu = 0;

    for (const [rar, rate] of Object.entries(crate.rarityRates)) {
      accu += rate;
      if (roll <= accu) return rar;
    }
    return "common";
  }

  let rewards = [];

  // Generate N bait berbeda
  for (let i = 0; i < dropCount; i++) {
    let rarity = chooseRarity();

    // List bait sesuai rarity
    let baitCandidates = Object.entries(items.baits)
      .filter(([name, data]) => data.rarity === rarity)
      .map(([name]) => name);

    // Kalau tidak ada bait di rarity tersebut → fallback ke common
    if (baitCandidates.length === 0) {
      baitCandidates = Object.entries(items.baits)
        .filter(([name, data]) => data.rarity === "common")
        .map(([name]) => name);
      rarity = "common";
    }

    // Pilih bait yang belum keluar
    let chosen = null;
    for (let tryCount = 0; tryCount < 10; tryCount++) {
      chosen = baitCandidates[Math.floor(Math.random() * baitCandidates.length)];
      if (!rewards.find(r => r.name === chosen)) break;
      chosen = null;
    }

    if (!chosen) continue; // fallback safety

    rewards.push({ name: chosen, rarity });
  }

  // Apply rewards ke inventory
  for (const r of rewards) {
    const id = r.name;
    user.inventory.baits[id] = (user.inventory.baits[id] || 0) + qtyPerItem;
  }

  save();

  // Format tampilan
  const rewardLines = rewards
    .map(r => `➡️ **${r.name} x${qtyPerItem}** (rarity: ${r.rarity})`)
    .join("\n");

  return msg.reply(
    `📦 Kamu membeli **${crate.name}**!\n` +
    `🎁 Crate langsung terbuka dan kamu mendapatkan:\n` +
    rewardLines
  );
}


  return msg.reply("Item tidak ditemukan.");
};
