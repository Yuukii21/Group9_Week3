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
