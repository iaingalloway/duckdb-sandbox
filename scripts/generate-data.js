import path from "path";
import { createRng, pick, pickN, weightedPick, zeroPad, randomIsoDate } from "./rng.js";
import {
  MANUFACTURER_SEEDS,
  QUALIFICATION_STANDARDS_POOL,
  MANUFACTURER_STATUS_WEIGHTS,
  CATEGORY_SEEDS,
  PART_STATUS_WEIGHTS,
  OWNER_POOL,
  PARTS_PER_MANUFACTURER,
  GENERATION_SEED,
  APPROVED_DATE_RANGE,
  REVIEW_DATE_RANGE,
} from "./fixtures.js";
import { generatePartNumber, PART_DESCRIPTIONS } from "./part-builders.js";
import { writeYaml, writeMdFrontmatter } from "./writers.js";

const rng = createRng(GENERATION_SEED);
const dataDirectory = path.join(new URL("..", import.meta.url).pathname, "data");

const categories = CATEGORY_SEEDS.map((seed, i) => ({
  id:          `CAT-${zeroPad(i + 1, 4)}`,
  family:      seed.family,
  subcategory: seed.subcategory,
}));

for (const category of categories) {
  writeYaml(path.join(dataDirectory, "categories", `${category.id}.yaml`), category);
}
console.log(`Wrote ${categories.length} categories.`);

const manufacturers = MANUFACTURER_SEEDS.map((seed, i) => ({
  id:      `MFR-${zeroPad(i + 1, 4)}`,
  name:    seed.name,
  country: seed.country,
  status:  weightedPick(rng, MANUFACTURER_STATUS_WEIGHTS),
  qualification_standards: pickN(rng, QUALIFICATION_STANDARDS_POOL, Math.floor(rng() * 3) + 1),
}));

for (const manufacturer of manufacturers) {
  writeYaml(path.join(dataDirectory, "manufacturers", `${manufacturer.id}.yaml`), manufacturer);
}
console.log(`Wrote ${manufacturers.length} manufacturers.`);

let partIndex = 1;
const allParts = [];

for (const manufacturer of manufacturers) {
  for (let _ = 0; _ < PARTS_PER_MANUFACTURER; _++) {
    const category     = pick(rng, categories);
    const partNumber   = generatePartNumber(rng, category.subcategory);
    const status       = weightedPick(rng, PART_STATUS_WEIGHTS);
    const partId       = `PART-${zeroPad(partIndex, 4)}`;
    const buildDescription = PART_DESCRIPTIONS[category.subcategory] ?? ((pn) => `Component ${pn}.`);

    const frontmatter = {
      id:              partId,
      part_number:     partNumber,
      description:     buildDescription(partNumber),
      category_id:     category.id,
      manufacturer_id: manufacturer.id,
      status,
      owner:           pick(rng, OWNER_POOL),
    };

    if (status === "approved" || status === "superseded" || status === "obsolete") {
      frontmatter.approved_date = randomIsoDate(rng, APPROVED_DATE_RANGE.from, APPROVED_DATE_RANGE.to);
    }

    frontmatter.review_date = randomIsoDate(rng, REVIEW_DATE_RANGE.from, REVIEW_DATE_RANGE.to);

    frontmatter.compliance = {
      rohs:  rng() > 0.1,
      reach: rng() > 0.15,
    };

    allParts.push({ id: partId, status, frontmatter });
    partIndex++;
  }
}

const approvedPartIds = allParts.filter((part) => part.status === "approved").map((part) => part.id);
for (const part of allParts) {
  if (part.status === "superseded" && approvedPartIds.length > 0) {
    part.frontmatter.superseded_by = pick(rng, approvedPartIds);
  }
}

for (const part of allParts) {
  writeMdFrontmatter(path.join(dataDirectory, "parts", `${part.id}.md`), part.frontmatter);
}
console.log(`Wrote ${allParts.length} parts.`);
