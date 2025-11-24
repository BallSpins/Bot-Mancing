const Equip = require('./equip')
const Profile = require('./profile')
const Help = require('./help')
const Shop = require('./shop')
const { addMoney, addLevel } = require('./admin')
const Buy = require('./buy')

// new
const { equipRod, equipBait } = require('./newEquip')
const fish = require('./fish/index')
const Inventory = require('./inventory')
const Sell = require('./sell')

const routes = async (msg, cmd, args) => {
  console.log(cmd, args)
  try {
    switch (cmd) {
      case 'shop': return await Shop(msg)
      case 'buy': return await Buy(msg, args)
      case 'sell': return await Sell(msg, args)
      case 'equip':
        if (!args[0]) return msg.reply("Gunakan: `!equip <rod|bait> <id>`");

        if (args[0] === "rod") 
          return await equipRod(msg, args.slice(1));
      
        if (args[0] === "bait") 
          return await equipBait(msg, args.slice(1));

        return msg.reply("Pilihan harus 'rod' atau 'bait'.");
      case 'profile': return await Profile(msg)
      case 'fish': return await fish(msg, args)
      case 'inventory': return await Inventory(msg, args)
      case 'help': return await Help(msg)
      case 'addmoney': return await addMoney(msg, args)
      case 'addLevel': return await addLevel(msg, args)
      default: return Help(msg)
    }
  } catch (e) {
    console.error(e);
    msg.reply('Terjadi error saat menjalankan command.');
  }
}

module.exports = routes