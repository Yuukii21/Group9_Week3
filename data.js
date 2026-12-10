const plantCollection = [
  { id: 1, name: "Monstera", category: "Indoor", daysSinceWater: 6, every: 7, waterNeededMl: 300 },
  { id: 2, name: "Snake Plant", category: "Indoor", daysSinceWater: 10, every: 14, waterNeededMl: 150 },
  { id: 3, name: "Peace Lily", category: "Indoor", daysSinceWater: 4, every: 4, waterNeededMl: 250 },
  { id: 4, name: "Cactus", category: "Succulent", daysSinceWater: 15, every: 21, waterNeededMl: 100 },
  { id: 5, name: "Basil", category: "Herb", daysSinceWater: 3, every: 3, waterNeededMl: 200 }
];

// Question 1 (map)
console.log("Q1: What are all the plant names in our app?");
const plantNames = plantCollection.map((plant) => plant.name);
console.log("Answer:", plantNames, "\n");


// Question 2 (filter)
console.log("Q2: Which plants need water today or tomorrow?");
const thirstyPlants = plantCollection.filter(
  (plant) => plant.daysSinceWater >= plant.every - 1
);
console.log("Answer:", thirstyPlants, "\n");

// Question 3 (reduce)
console.log("Q3: How much total water (in mL) is needed to water all plants?");
const totalWaterMl = plantCollection.reduce(
  (sum, plant) => sum + plant.waterNeededMl,
  0
);
console.log(`Answer: ${totalWaterMl} mL\n`);

// Challenge Task (Mini Report)
console.log("Challenge Task: Plant Care Mini Report");
const careReport = plantCollection.map((plant) => {
  const daysLeft = plant.every - plant.daysSinceWater;
  return {
    Plant: plant.name,
    Type: plant.category,
    WaterVolume: `${plant.waterNeededMl} mL`,
    Status: daysLeft <= 0 ? "Water Today!" : `In ${daysLeft} day(s)`
  };
});
console.table(careReport);
