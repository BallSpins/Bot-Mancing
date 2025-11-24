const { getUser, save } = require('./../../context/index')
const rollFishing = require('./function');

module.exports = (msg, args) => {
  const user = getUser(msg.author.id);

  if (!user.equippedRod) return msg.reply("Kamu belum equip rod.");
  if (!user.equippedBait) return msg.reply("Kamu belum equip bait.");

  const baitCount = user.inventory.baits[user.equippedBait] || 0;
  if (baitCount <= 0)
    return msg.reply("Umpanmu habis! Equip umpan lain dulu.");

  const result = rollFishing(user.equippedRod, user.equippedBait);

  if (!result) return msg.reply("Error: rod / bait tidak valid.");

  // Kurangi bait jika tidak refund
  if (!result.baitRefund) {
    user.inventory.baits[user.equippedBait]--;

    // Jika bait habis, hapus object & unequip
    if (user.inventory.baits[user.equippedBait] <= 0) {
      delete user.inventory.baits[user.equippedBait];
      user.equippedBait = null;
    }
  }

  // Tambahkan ikan
  const key = `${result.fish}_${result.size}`;
  user.inventory.fish[key] = (user.inventory.fish[key] || 0) + 1;

  // Tambahkan ingredient jika dapat
  if (result.ingredient) {
    user.inventory.ingredients[result.ingredient] =
      (user.inventory.ingredients[result.ingredient] || 0) + 1;
  }

  save();

  msg.reply(
    `🎣 Kamu menangkap **${result.fish} (${result.size})**!\n` +
      `💰 Nilai: ${result.value}\n` +
      (result.ingredient ? `🧩 Bonus: ${result.ingredient}\n` : "") +
      (result.baitRefund ? `✨ Bait kamu tidak berkurang!` : "") +
      (!user.equippedBait ? `\n⚠️ Umpanmu HABIS.` : "")
  );
};
