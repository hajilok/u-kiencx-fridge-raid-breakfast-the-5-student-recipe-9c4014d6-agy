import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const RECIPE = [
  "Salted Honey Oat-Crunch French Toast",
  "Serves 1 | 8 min | ~40g protein",
  "",
  "Ingredients:",
  "- 2 large eggs",
  "- 180g (3/4 cup) plain Greek yogurt",
  "- 2 slices wholemeal bread",
  "- 40g (1/2 cup) rolled oats",
  "- 1 tbsp butter or oil",
  "- 1 tbsp honey or syrup",
  "- 1/2 tsp cinnamon, 1/4 tsp salt",
  "",
  "Steps:",
  "1. Whisk eggs, 1 tbsp yogurt, half the cinnamon, and half the salt in a shallow bowl; soak bread 20 sec/side.",
  "2. Heat 1 tsp butter in a pan on medium; lay in bread, pour leftover egg over slices, fry 2 min, add 1 tsp butter, flip, and fry 2 min until crisp. Move to a clean plate.",
  "3. Heat last 1 tsp butter on medium; toast oats 90 sec until nutty. On low, stir in half the honey, rest of cinnamon, and rest of salt 20 sec until glossy.",
  "4. Top hot toast with remaining cold yogurt, drizzle remaining honey, and pile sizzling salted-honey oats straight on top.",
  "",
  "Protein: ~40g (yogurt 17g, 2 eggs 12g, 2 bread 6g, oats 5g)",
].join("\n");

if (RECIPE.trim().length === 0 || RECIPE.length > 1000) {
  throw new Error(`Invalid recipe length: ${RECIPE.length}`);
}

const outPath = process.argv[2] ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, RECIPE, "utf8");
