// Pitch the 1 kg High-Protein Pizza — make.fun entry.
//
// The program writes exactly one file, the pitch, to the output
// directory the harness provides in MAKEFUN_OUTPUT_DIR. It reads
// nothing, calls no network, and writes nowhere else.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The pitch. Protein maths, all from ordinary shop-bought ingredients:
// 250 g fat-free Greek yogurt ~25 g protein, 250 g self-raising flour
// ~25 g, 120 g tomato passata ~2 g, 150 g reduced-fat mozzarella ~36 g,
// 100 g shredded roast chicken ~31 g, 30 g Parmesan ~11 g — about
// 130 g of protein across a whole kilo of pizza.
const PITCH =
  "One kilo of pizza, 130 grams of protein, and not a sad diet slice in sight. " +
  "The base is a two-ingredient dough — 250g fat-free Greek yogurt kneaded into 250g self-raising flour — " +
  "rolled thin and brushed with 120g rich tomato passata. " +
  "On top: 150g stretchy reduced-fat mozzarella, 100g shredded roast chicken, 30g of Parmesan, " +
  "and peppers, red onion and chilli flakes for bite. " +
  "Twenty minutes in a hot home oven and the crust blisters golden, the cheese bubbles, " +
  "and you are carving up a whole kilo of proper pizza that eats like a cheat meal and works like a gym meal. " +
  "Bake it tonight.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PITCH, "utf8");
