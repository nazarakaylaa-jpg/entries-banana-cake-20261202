// One Pound, One Perfect Banana Cake
// make.fun entry: writes the recipe text to /output/entry.txt
// (UTF-8, 1-1000 characters, not only whitespace).
import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE = [
  "ONE-POUND BANANA CAKE",
  "",
  "1 lb (454 g) plain flour, 1 lb (454 g) soft butter, 1 lb (454 g) caster sugar, 1 lb (454 g) eggs, about 9, 1 lb (454 g) very ripe bananas, about 4, skins black, mashed. Plus 2 tsp baking powder, pinch of salt.",
  "",
  "Heat oven to 170°C (325°F); butter and line a 23 cm round tin.",
  "",
  "Cream butter and sugar 4 minutes until pale. Beat in eggs gradually, fold in banana. Sift in flour, baking powder, salt; fold gently until just combined.",
  "",
  "Pour in and bake 55–60 minutes until golden and a skewer comes out clean. Cool 10 minutes in the tin, then on a rack. Slice warm: soft, buttery, caramel-banana aroma.",
  "",
  "VARIATIONS: (1) Chocolate chip — fold in 100 g dark chocolate chips. (2) Spiced walnut — 1 tsp cinnamon, ½ tsp nutmeg, 80 g walnuts.",
  "",
  "TIPS: (1) Moist crumb — black-skinned bananas only; underripe fruit bakes dry. (2) Even rise — room-temp eggs and butter; don't open the oven before 45 minutes. (3) Banana flavour — mash half smooth, dice the rest — banana in every bite.",
].join("\n");

// Gate: the sealed scorer only accepts UTF-8 text of 1-1000 characters,
// not only whitespace. Refuse to write anything that would fail it.
if (RECIPE.length < 1 || RECIPE.length > 1000 || RECIPE.trim().length === 0) {
  throw new Error(`entry length ${RECIPE.length} is outside the 1-1000 character gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
console.log(`wrote /output/entry.txt (${RECIPE.length} characters)`);
