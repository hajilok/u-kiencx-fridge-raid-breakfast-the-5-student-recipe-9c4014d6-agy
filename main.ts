import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const RECIPE = [
  "Smoky Corn & Cheddar Migas",
  "Serves 1 | 8 min | ~42g protein",
  "",
  "Ingredients:",
  "- 3 large eggs",
  "- 2 slices wholemeal bread, torn",
  "- 40g (1/3 cup) grated cheddar",
  "- 75g (1/3 cup) plain Greek yogurt",
  "- 75g (1/2 cup) frozen sweetcorn",
  "- 1 tbsp butter or oil",
  "- 1/2 tsp each smoked paprika, salt",
  "- 1/4 tsp each garlic powder, chili flakes, black pepper",
  "",
  "Steps:",
  "1. Heat 2 tsp butter in a pan on medium; fry bread with half the salt 90 sec until crisp, pile on one side of a plate, and dust with half the paprika.",
  "2. Blister corn dry on high 90 sec until charred in spots.",
  "3. Pull pan off heat 15 sec; whisk eggs in a mug with garlic, chili flakes, pepper, and remaining paprika and salt.",
  "4. On medium-low, add last 1 tsp butter and fold eggs with corn 90 sec into soft glossy curds; melt in cheddar off heat.",
  "5. Slide eggs beside croutons, dollop cool yogurt on top, and scatter crisp croutons over all.",
  "",
  "Protein: ~42g (3 eggs 18g, cheddar 9g, yogurt 7g, 2 bread 6g, corn 2g)",
].join("\n");

if (RECIPE.trim().length === 0 || RECIPE.length > 1000) {
  throw new Error(`Invalid recipe length: ${RECIPE.length}`);
}

const outPath = process.argv[2] ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, RECIPE, "utf8");
