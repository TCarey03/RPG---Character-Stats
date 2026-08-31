const name = "Arin";
const homeWorld = "Eldoria";
const baseClass = "Warrior";

let currentHealth = 100;
let experiencePoints = 0;

console.log("=== Character Starting Stats ===");
console.log("Name:", name);
console.log("Home World:", homeWorld);
console.log("Class:", baseClass);
console.log("Health:", currentHealth);
console.log("Experience Points:", experiencePoints);

// Phase 2: Power Calculations
let powerLevel = (currentHealth * 0.5) + (experiencePoints * 10);

console.log("Starting Power Level:", powerLevel);

// Hero finds a Health Potion
currentHealth += 20;
experiencePoints += 50;

powerLevel = (currentHealth * 0.5) + (experiencePoints * 10);

console.log("=== After Finding Health Potion ===");
console.log("Health:", currentHealth);
console.log("Experience Points:", experiencePoints);
console.log("Updated Power Level:", powerLevel);

// Phase 3: Training Montage
for (let day = 1; day <= 5; day++) {
    experiencePoints += 20;
    console.log("Day " + day + ": Training hard... XP is now " + experiencePoints);
}

console.log("Final Experience Points:", experiencePoints);
