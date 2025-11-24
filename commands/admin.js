const { getUser, save } = require('./../context/index')

const ADMIN_IDS = ["985555957121679372", "686126275441721355", "852877851581612032"];
const isAdmin = (id) => ADMIN_IDS.includes(id)

const addMoney = async (msg, args) => {
  if (!isAdmin(msg.author.id)) msg.reply("Kamu tidak punya izin (Admin only).")

  const userId = args[0]
  const amount = parseInt(args[1])

  if (!userId || isNaN(amount)) msg.reply("Gunakan: !addmoney <userID> <jumlah>")

  const target = getUser(userId)
  target.balance += amount

  save()
  return msg.reply(`Berhasil menambahkan ${amount} ke user ${userId}.`)
}

const addLevel = async (msg, args) => {
  if (!isAdmin(msg.author.id)) msg.reply("Kamu tidak punya izin (Admin only).")

  const userId = args[0]
  const amount = parseInt(args[1])

  if (!userId || isNaN(amount)) msg.reply("Gunakan: !addlevel <userID> <jumlah>")

  const target = getUser(userId)
  for (let i = 0; i < amount; i++) {
    target.level++;
    target.balance += 500 * target.level; // reward default
  }

  save()
  return msg.reply(`Berhasil menambahkan ${amount} level ke user ${userId}.`)
}

module.exports = {
  addMoney,
  addLevel
}