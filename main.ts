import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const RECIPE = [
  "Sizzling Paprika-Yogurt Eggs & Toast",
  "Serves 1 | 9 min | ~39g protein",
  "",
  "Ingredients:",
  "- 3 large eggs",
  "- 150g (2/3 cup) plain Greek yogurt",
  "- 1 slice wholemeal bread",
  "- 75g (1/2 cup) frozen peas",
  "- 4 tsp butter (or oil)",
  "- 1/2 tsp each garlic powder, smoked paprika",
  "- 1/4 tsp each chili flakes, salt, black pepper",
  "",
  "Steps:",
  "1. On your plate, stir yogurt with half the garlic and half the salt; spread wide.",
  "2. Dry-toast bread in a pan over medium 75 sec/side until crisp; set on plate rim.",
  "3. Blister peas in the hot dry pan on medium-high 90 sec. Lower to medium, melt 2 tsp butter, crack eggs over peas, season with remaining salt and pepper, and fry 2-3 min for crisp lacy edges and runny yolks.",
  "4. Slide pea-studded eggs onto yogurt. Off heat, melt remaining 2 tsp butter with paprika, chili flakes, and remaining garlic 15 sec until sizzling crimson; spoon over eggs and dunk toast.",
  "",
  "Protein: ~39g (3 eggs 18g, Greek yogurt 14g, peas 4g, bread 3g)",
].join("\n");

if (RECIPE.trim().length === 0 || RECIPE.length > 1000) {
  throw new Error(`Invalid recipe length: ${RECIPE.length}`);
}

const outPath = process.argv[2] ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, RECIPE, "utf8");
