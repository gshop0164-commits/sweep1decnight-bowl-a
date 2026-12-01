// Miso-butter chicken ramen — one pack, seriously upgraded.
// Writes the recipe to <MAKEFUN_OUTPUT_DIR>/entry.txt and checks the gate.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE_A = `MISO-BUTTER CHICKEN RAMEN — one pack, upgraded.
Broth boost: 1 tbsp white miso + 15 g salted butter + 1 tsp soy sauce + 1/2 tsp chilli oil, stirred into the sachet.
Protein: 120 g chicken thigh, sliced thin.
Vegetables: 60 g mushrooms + 40 g spring onion, sliced.
Egg: 1 egg, jammy.
Toppings: 1 tsp toasted sesame seeds + 1 sheet nori, torn.
1. Boil 500 ml water; simmer the chicken 3 min until just cooked.
2. Add the noodle block; cook 2 min, stirring to loosen.
3. Whisk in miso, butter, soy sauce and chilli oil; cook 1 min.
4. Add mushrooms; cook 1 min more, then take off the heat.
5. Meanwhile boil the egg 6.5 min, chill in cold water, halve.
6. Serve: noodles, broth, chicken, mushrooms, egg, spring onion, sesame, nori.
Variations: (1) swap chicken for 120 g prawns, simmered 2 min; (2) stir in 1 tsp peanut butter for a nutty, richer broth.
Anti-soggy tips: (1) cook noodles 1 min under packet time; (2) serve at once, never let noodles soak; (3) keep egg and toppings out of the pot.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");

// Gate first: length must be 1-1000 chars, and the text must not be blank.
if (RECIPE_A.length < 1 || RECIPE_A.length > 1000) {
  throw new Error(`recipe length ${RECIPE_A.length} outside 1-1000`);
}
if (RECIPE_A.trim().length === 0) {
  throw new Error("recipe is blank");
}

writeFileSync(target, RECIPE_A, "utf8");
const back = readFileSync(target, "utf8");
if (back !== RECIPE_A) {
  throw new Error("round-trip mismatch");
}
console.log(`entry.txt written: ${back.length} characters`);
