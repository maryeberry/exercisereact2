const exercises = [
  {
    name: "Push Ups",
    type: "repetition",
    suggested: { name: "Sit Ups", type: "repetition" }
  },
  {
    name: "Sit Ups",
    type: "repetition",
    suggested: { name: "Squats", type: "repetition" }
  },
  {
    name: "Squats",
    type: "repetition",
    suggested: { name: "Push Ups", type: "repetition" }
  },
  {
    name: "Plank",
    type: "duration",
    suggested: { name: "Wall Sit", type: "duration" }
  },
  {
    name: "Wall Sit",
    type: "duration",
    suggested: { name: "Plank", type: "duration" }
  },
];

export default exercises;
