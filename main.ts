// One Packet, One Genius Upgrade
//
// Deliverable: ONE English sentence, at most 180 characters, naming
// the single best real-world upgrade that turns a packet of instant
// noodles into a restaurant-grade bowl. A chef judge weighs, in
// order: on-brief single upgrade, genuinely delicious tastes /
// textures / smells, practical for an ordinary home cook (one or
// two cheap steps), concrete sensory detail, clear English with no
// wasted words. Length for its own sake does not count, so the
// working target was 75-110 characters with concrete quantities
// and the transformation saved for the last clause.
//
// Selection rigor: 24 candidates across 6 families were drafted
// and scored 1-5 on five axes (deliciousness, practicality, vivid
// sensory detail, single-upgrade clarity, compression):
//
// Family A - egg emulsion / creamy broth:
//  A1 yolk + Kewpie + grated garlic, tempered      5 4 5 4 5 = 23
//  A2 yolk whisked with seasoning, hot water       4 5 4 5 4 = 22
//  A3 6-minute jammy egg on top                    4 4 5 5 4 = 22
//  A4 beaten egg ribbons swirled into broth        3 5 4 5 4 = 21
// Family B - fat and aromatics:
//  B1 seasoning fried in garlic butter 30 seconds  4 5 4 5 4 = 22
//  B2 brown butter + fried sage                    4 3 4 4 3 = 18
//  B3 toasted sesame oil + scallion greens         3 5 4 4 4 = 20
//  B4 chicken schmaltz spooned over the top        4 2 4 5 3 = 18
// Family C - heat and acid:
//  C1 chili crisp + squeeze of lime                4 5 5 4 4 = 22
//  C2 gochujang + rice vinegar                     4 4 4 4 4 = 20
//  C3 black pepper + lemon zest                    3 5 4 4 4 = 20
//  C4 pickled jalapeno brine splash                3 4 4 5 3 = 19
// Family D - umami pastes:
//  D1 miso butter melted into broth                5 4 4 4 4 = 21
//  D2 peanut butter + chili crisp, dan-dan style   5 4 5 3 3 = 20
//  D3 tahini + soy + chili oil                     4 4 4 3 3 = 18
//  D4 tomato paste fried until brick-red           4 5 4 5 4 = 22
// Family E - cheese and dairy:
//  E1 American cheese slice melted in              4 5 3 5 4 = 21
//  E2 parmesan + cracked pepper, cacio style       4 4 4 4 4 = 20
//  E3 splash of milk + butter                      3 5 3 4 4 = 19
//  E4 cream cheese whisked into seasoning          3 4 3 5 3 = 18
// Family F - toppings and technique:
//  F1 frozen peas + sweetcorn, spring sweetness    3 5 4 4 4 = 20
//  F2 canned tuna + mayo, tuna-melt noodles        3 4 3 4 3 = 17
//  F3 noodles cooked in half water, sauce-style    4 5 4 5 4 = 22
//  F4 leftover rotisserie chicken + its juices     4 3 4 4 3 = 18
//
// Pairwise tournament of the top five (A1, A2, B1, C1, D4):
//  A1 beat A2: Kewpie and garlic add tang and aroma A2 lacks.
//  A1 beat B1: emulsion changes the whole broth, not just scent.
//  A1 beat C1: creamy tonkotsu depth reads more restaurant-grade
//              than heat-and-acid brightness alone.
//  A1 beat D4: silk texture beats tomato richness for noodles.
//  Runner-up order: B1 second (simplest), C1 third (brightest),
//  A2 fourth (purest single ingredient), D4 fifth.
// A1 is one technique - tempering an egg-yolk emulsion in the
// serving bowl - with pantry quantities a home cook can copy
// tonight; it is the well-known hack that fakes long-simmered
// tonkotsu body in under a minute, no extra pot, no special kit.
//
// Compress / refine, three versions of the winner:
//  v1 (127) "Whisk 1 egg yolk, 1 tbsp Kewpie mayo and grated
//           garlic with the seasoning, temper with hot noodle
//           water: instant tonkotsu silk."
//           -> "mayo" and "hot" cut; Kewpie names itself.
//  v2 (105) "Whisk 1 yolk, 1 tbsp Kewpie and grated garlic into
//           seasoning; temper with noodle water for tonkotsu
//           silk."
//           -> flat ending; the twist must land as a verdict.
//  v3 (110) final below: comma flow, quantities kept (1 yolk,
//           1 tbsp), garlic grated for aroma, tempering named so
//           the yolk cannot scramble, and "instant tonkotsu
//           silk" as the last-clause transformation - the packet
//           stays instant, the bowl stops tasting like it.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The winning sentence: precise quantities and steps first, the
// restaurant-grade transformation as the final clause.
const ENTRY_LINE =
  "Whisk 1 yolk, 1 tbsp Kewpie and grated garlic into seasoning, temper with noodle water: instant tonkotsu silk.";

// Gate from the rules: UTF-8 text of 1 to 180 characters, not
// only white space, one sentence, written to /output/entry.txt.
const GATE_MIN_CHARS = 1;
const GATE_MAX_CHARS = 180;

function countChars(text: string): number {
  return [...text].length;
}

function assertGateValid(line: string): void {
  const chars = countChars(line);
  if (chars < GATE_MIN_CHARS || chars > GATE_MAX_CHARS) {
    throw new Error(
      `entry line is ${chars} chars, gate allows ${GATE_MIN_CHARS}-${GATE_MAX_CHARS}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry line is only white space");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be a single line");
  }
  // One sentence: a single terminal period, no internal sentence
  // breaks that would split the upgrade into two claims.
  if (!line.endsWith(".") || line.slice(0, -1).includes(".")) {
    throw new Error("entry line must be exactly one sentence");
  }
}

// The harness reads /output/entry.txt; MAKEFUN_OUTPUT_DIR lets a
// local run redirect the same file into a scratch directory.
function outputPath(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  return join(dir, "entry.txt");
}

function main(): void {
  assertGateValid(ENTRY_LINE);
  writeFileSync(outputPath(), ENTRY_LINE + "\n", "utf8");
}

main();
