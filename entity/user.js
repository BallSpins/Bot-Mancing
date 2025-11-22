const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, '..', 'data');
const USERS_FILE = path.join(DATA_DIR, 'users.json');

if (!fs.existsSync(USERS_FILE)) {
  fs.writeFileSync(USERS_FILE, JSON.stringify({}));
}

// MUAT SEMUA USER SEKALI SAJA
let users = JSON.parse(fs.readFileSync(USERS_FILE));

class User {
  constructor(id) {
    this.id = id;
    this.balance = 0;
    this.xp = 0;
    this.level = 0;

    this.inventory = {
      rods: ["rod_wood"],
      baits: {},
      fishes: [],
    };

    this.equippedRod = "rod_wood";
    this.lastFishedAt = 0;
  }

  save() {
    users[this.id] = this;
    fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
  }

  static get(id) {
    // jika belum ada → buat baru dan simpan
    if (!users[id]) {
      users[id] = new User(id);
      fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
    }

    // return referensi asli, bukan copy
    return users[id];
  }
}

module.exports = User;
