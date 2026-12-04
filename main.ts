import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const RECIPE = [
  "Crisp-Crouton Chili-Butter Eggs & Yogurt",
  "Serves 1 | 9 min | ~42g protein",
  "",
  "Ingredients:",
  "- 3 large eggs, 150g (2/3 cup) plain Greek yogurt",
  "- 2 slices wholemeal bread, torn; 75g (1/2 cup) frozen peas",
  "- 2 tbsp butter or oil, 1 tbsp water",
  "- 1/2 tsp each smoked paprika, garlic powder, salt",
  "- 1/4 tsp each chili flakes, black pepper",
  "",
  "Steps:",
  "1. Stir yogurt on a plate with 1/4 tsp garlic and 1/8 tsp salt.",
  "2. Heat 2 tsp butter in a pan on medium; fry bread with 1/8 tsp salt 90 sec until crisp, set on plate edge.",
  "3. Blister peas dry on high 75 sec; smash flat. Lower to medium, heat 1 tsp butter, crack eggs on top with 1/4 tsp salt and pepper, fry 90 sec for lacy edges; splash water, cover with a lid or second plate 60 sec until whites set, yolks wobble.",
  "4. Slide onto yogurt. Off heat, swirl last 1 tbsp butter with paprika, chili flakes, and 1/4 tsp garlic 15 sec until sizzling crimson; spoon over eggs, top with croutons.",
  "",
  "Protein: ~42g (3 eggs 18g, yogurt 14g, 2 bread 6g, peas 4g)",
].join("\n");

if (RECIPE.trim().length === 0 || RECIPE.length > 1000) {
  throw new Error(`Invalid recipe length: ${RECIPE.length}`);
}

const outPath = process.argv[2] ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, RECIPE, "utf8");
