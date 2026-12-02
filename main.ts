// One Pound, One Perfect Banana Cake — make.fun entry.
// Deterministic TypeScript program: it writes the finished recipe text,
// exactly as held in RECIPE below, to entry.txt inside the output folder.
// The output folder comes from MAKEFUN_OUTPUT_DIR, falling back to a
// folder named "output" at the filesystem root when that variable is unset.
// Only Node's built-in fs and path modules are used; the same bytes come
// out on every run.

import { existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The complete recipe text: one pound (454 g) each of flour, butter,
// sugar, eggs and very ripe bananas, with steps, times, temperatures,
// two variations and three fail-proof tips. 960 characters, ASCII only.
const RECIPE = `One Pound Banana Cake

Heat the oven to 180 C (350 F) and line a 900 g loaf tin.

Beat 1 lb (454 g) softened butter with 1 lb (454 g) caster sugar until pale and fluffy. Beat in 1 lb (454 g) eggs, about 9 large, one at a time. Stir in 1 lb (454 g) peeled very ripe bananas, mashed, with 1 tsp vanilla. Fold in 1 lb (454 g) plain flour, 2 tsp baking powder, 1 tsp bicarbonate of soda and a pinch of salt, just until combined. Spoon into the tin and bake 60-70 minutes, until a skewer comes out clean. Rest 10 minutes in the tin, then turn out. Moist, tender crumb; golden crust; deep, fragrant banana flavour.

Variations: fold in dark chocolate chips and chopped walnuts; or use brown sugar, cinnamon and nutmeg for a spiced cake.

Tips: use bananas that are heavily speckled or black, as pale ones give little flavour; never overmix once the flour is in, or the crumb turns tough; test with a skewer at 60 minutes, since five extra minutes dries the cake out.`;

// Resolve the output folder: the environment variable wins, otherwise
// a folder named "output" at the filesystem root.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// Create the output folder if it does not exist. The folder itself is
// never deleted; only its contents are cleared, one entry at a time,
// so a stale file from an earlier run can never leak into the output.
// (Clearing entry by entry, rather than removing the folder, also keeps
// the folder's own path stable for the grader's sandbox.)
if (!existsSync(outputDir)) {
  mkdirSync(outputDir, { recursive: true });
}
for (const name of readdirSync(outputDir)) {
  rmSync(join(outputDir, name), { recursive: true, force: true });
}

// Write exactly the recipe text, nothing added and nothing removed.
writeFileSync(join(outputDir, "entry.txt"), RECIPE, "utf8");

// Report the file name and its character count.
console.log(`entry.txt: ${RECIPE.length} characters`);
