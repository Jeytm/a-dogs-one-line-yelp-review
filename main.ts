// A Dog's One-Line Yelp Review — u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9
// One short, funny Yelp review written by a dog about the vet. The star
// rating is part of the joke: one star for the exam, but the biscuit bribe
// was excellent — so the outraged complaint ends with the dog coming back
// for more biscuits. Dog logic (snacks first) beats the punchline setup.
import { mkdirSync, writeFileSync } from "node:fs";

const REVIEW =
  "One star for the vet. He poked my butt, called me a 'good boy' like that fixes it, then gave me a biscuit. The biscuit was excellent. I have filed a formal complaint. I will be back for the biscuit.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", REVIEW, "utf8");
console.log(`Wrote ${REVIEW.length} characters to /output/entry.txt`);
