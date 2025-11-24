const { Pagination } = require("pagination.djs");
const { getUser, save } = require("./../context/index");
const items = require("./../data/newitems.json");
const fishesData = require("./../data/newfish.json");

module.exports = async (msg, args) => {
  const user = getUser(msg.author.id);
  const sub = args.join(" ").toLowerCase();

  // ========== LIST MODE ==========
  if (!sub) return showSellList(msg, user);

  // ========== SELL ALL ==========
  if (sub === "all fishes") return sellAllFishes(msg, user);
  if (sub === "all ingredients") return sellAllIngredients(msg, user);
  if (sub === "all") return sellAll(msg, user);

  // ========== SELL SPECIFIC ==========
  return sellSpecific(msg, user, sub);
};

function showSellList(msg, user) {
  const pagination = new Pagination(msg);

  pagination.setTitle("💰 Sell Items");
  pagination.setColor("#00b0f4");
  pagination.setDescription("Daftar item yang bisa kamu jual.");
  pagination.setTimestamp();

  const fields = [];

  // ========== FISH LIST ==========
  fields.push({
    name: "🐟 **FISHES**",
    value: "──────────────────────────────",
    inline: false,
  });

  let totalFish = 0;
  for (const [id, qty] of Object.entries(user.inventory.fish)) {
    const lastUnderscore = id.lastIndexOf("_");
    const name = id.substring(0, lastUnderscore);  
    const size = id.substring(lastUnderscore + 1); 

    const price = fishesData[name]?.[size] ?? 0;
    const total = price * qty;
    totalFish += total;

    fields.push({
      name: `${name} (${size})`,
      value: `Qty: **${qty}** | Price: **${price}** | Total: **${total}**\nID: \`${id}\``,
      inline: false,
    });
  }


  fields.push({
    name: "💵 Total Fishes",
    value: `**${totalFish}**`,
    inline: false,
  });

  // ========== INGREDIENT LIST ==========
  fields.push({
    name: "🧩 **INGREDIENTS**",
    value: "──────────────────────────────",
    inline: false,
  });

  let totalIng = 0;
  for (const [id, qty] of Object.entries(user.inventory.ingredients)) {
    const price = items.ingredients[id] ?? 0;
    const total = price * qty;
    totalIng += total;

    fields.push({
      name: id,
      value: `Qty: **${qty}** | Price: **${price}** | Total: **${total}**\nID: \`${id}\``,
      inline: false,
    });
  }

  fields.push({
    name: "💵 Total Ingredients",
    value: `**${totalIng}**`,
    inline: false,
  });

  pagination.addFields(fields);
  pagination.paginateFields(true);
  pagination.render();
}

function sellAllFishes(msg, user) {
  let total = 0;

  for (const [id, qty] of Object.entries(user.inventory.fish)) {
    const lastUnderscore = id.lastIndexOf("_");
    const name = id.substring(0, lastUnderscore);  
    const size = id.substring(lastUnderscore + 1);
    const price = fishesData[name]?.[size] ?? 0;

    total += price * qty;
  }

  user.money += total;
  user.inventory.fish = {};
  save();

  return msg.reply(`🐟 Semua ikan berhasil dijual! Total: **${total}**`);
}

function sellAllIngredients(msg, user) {
  let total = 0;

  for (const [id, qty] of Object.entries(user.inventory.ingredients)) {
    const price = items.ingredients[id] ?? 0;
    total += price * qty;
  }

  user.money += total;
  user.inventory.ingredients = {};
  save();

  return msg.reply(`🧩 Semua ingredients berhasil dijual! Total: **${total}**`);
}

function sellAll(msg, user) {
  let total = 0;

  // Fish
  for (const [id, qty] of Object.entries(user.inventory.fish)) {
    const lastUnderscore = id.lastIndexOf("_");
    const name = id.substring(0, lastUnderscore);  
    const size = id.substring(lastUnderscore + 1);
    const price = fishesData[name]?.[size] ?? 0;

    total += price * qty;
  }

  // Ingredients
  for (const [id, qty] of Object.entries(user.inventory.ingredients)) {
    const price = items.ingredients[id] ?? 0;
    total += price * qty;
  }

  user.money += total;
  user.inventory.fish = {};
  user.inventory.ingredients = {};
  save();

  return msg.reply(`🛒 Semua item berhasil dijual! Total: **${total}**`);
}

function sellSpecific(msg, user, id) {
  // ========== FISH ==========
  if (user.inventory.fish[id]) {
    const qty = user.inventory.fish[id];
    const [name, size] = id.split("_");
    const price = fishesData[name][size];
    const total = price * qty;

    delete user.inventory.fish[id];
    user.money += total;
    save();

    return msg.reply(
      `🐟 Berhasil menjual **${id} x${qty}**\nTotal: **${total}**`
    );
  }

  // ========== INGREDIENT ==========
  if (user.inventory.ingredients[id]) {
    const qty = user.inventory.ingredients[id];
    const price = items.ingredients[id]?.price ?? 0;
    const total = price * qty;

    delete user.inventory.ingredients[id];
    user.money += total;
    save();

    return msg.reply(
      `🧩 Berhasil menjual **${id} x${qty}**\nTotal: **${total}**`
    );
  }

  return msg.reply(`❌ Item dengan ID **${id}** tidak ditemukan.`);
}
