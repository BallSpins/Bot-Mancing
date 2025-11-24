const items = require('./../../data/newitems.json');
const fishes = require("./../../data/newfish.json");

function weightedRandom(weights) {
  const entries = Object.entries(weights);
  const total = entries.reduce((a, b) => a + b[1], 0);
  let roll = Math.random() * total;

  for (const [key, weight] of entries) {
    if (roll < weight) return key;
    roll -= weight;
  }
}

function randomPick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function getFishCandidates(bait) {
  const tiers = ["excellent", "great2", "great", "good", "medium", "awesome"];
  const result = [];

  tiers.forEach(tier => {
    if (!bait[tier]) return;

    bait[tier].forEach(target => {
      if (target === "All Fish") {
        Object.keys(fishes).forEach(f => result.push(makeId(f)));
      } else if (target !== "Ingredients") {
        result.push(makeId(target));
      }
    });
  });

  return [...new Set(result)];
}


function getIngredientChance(bait) {
  const map = {
    medium: 0.1,
    good: 0.2,
    great: 0.3,
    great2: 0.3,
    excellent: 0.4,
    awesome: 0.6
  };

  let chance = 0;

  for (const tier in bait) {
    if (bait[tier]?.includes("Ingredients") && map[tier]) {
      chance = Math.max(chance, map[tier]);
    }
  }

  return chance;
} 

function makeId(name) {
  return name.toLowerCase().replace(/\s+/g, "_");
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

function rollFishing(userRodName, userBaitName) {
  const rod = items.rods[userRodName];
  const bait = items.baits[userBaitName];
  console.log(rod, userRodName, bait, userBaitName)

  if (!rod || !bait) return null;

  const candidates = getFishCandidates(bait);
  const fishName = randomPick(candidates);
  const fishData = findItem(fishes, fishName);
if (!fishData) return null;
  const size = weightedRandom(rod.sizeWeight);
  const value = fishData[size];

  const ingredientChance = getIngredientChance(bait);
  let ingredient = null;

  if (Math.random() < ingredientChance) {
    ingredient = randomPick(items.ingredients);
  }

  let baitRefund = false;
  if (rod.baitRefundChance && Math.random() < rod.baitRefundChance) {
    baitRefund = true;
  }

  return {
    fish: fishName,
    size,
    value,
    ingredient,
    baitRefund
  };
}

module.exports = rollFishing;
