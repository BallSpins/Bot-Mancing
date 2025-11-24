const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, '../data');
const USERS_FILE = path.join(DATA_DIR, 'users.json');
const ITEMS_FILE = path.join(DATA_DIR, 'items.json');
const FISH_FILE = path.join(DATA_DIR, 'fish.json');

function loadJson(p) {
  return JSON.parse(fs.readFileSync(p, 'utf8'));
}

function saveJson(p, obj) {
  fs.writeFileSync(p, JSON.stringify(obj, null, 2));
}

const items = loadJson(ITEMS_FILE);
const fish = loadJson(FISH_FILE);
let users = loadJson(USERS_FILE);

function save() {
  saveJson(USERS_FILE, users);
}

function getUser(id) {
  if (!users.users[id]) {
    users.users[id] = {
      id,
      balance: 100,
      xp: 0,
      level: 0,

      inventory: {
        rods: [],        // list rod yg dimiliki
        baits: {},
        fish: {},                 // { bait_id: jumlah }
        ingredients: {}            // { ingredient_name: jumlah }
      },

      equippedRod: null,
      equippedBait: null,          // bait yang dipakai saat ini
      lastFishAt: 0
    };

    save();
  }

  return users.users[id];
}



module.exports = {
  items,
  fish,
  users,
  getUser,
  save
};
