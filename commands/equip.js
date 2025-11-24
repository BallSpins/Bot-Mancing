const { getUser, save } = require('./../context/index')

module.exports = async (msg, args) => {
  const user = getUser(msg.author.id);
  const id = args[0];
  if (!id) return msg.reply('Gunakan: !equip <rod_id>');
  if (!user.inventory.rods.includes(id)) return msg.reply('Kamu tidak punya rod itu.');
  user.equippedRod = id;
  save()
  return msg.reply(`Menggunakan ${id}.`);
}