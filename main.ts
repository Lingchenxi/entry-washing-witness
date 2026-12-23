// Round two rewrite for the washing machine sock excuse contest.
// First round finished mid-field, so the metaphor changes completely.
// Witness protection gives the missing sock a new identity story.
// The delicates cycle is the crime it supposedly witnessed here.
// First person voice keeps the machine as the speaker throughout.
// Sixteen candidates were written and compared before choosing.
// Revision pass one: witness protection hook confirmed as strongest.
// Revision pass two: final line locked for round two submission.
// Edit alpha this session: argyle detail kept for specificity.
// Edit beta this session: eighty-eight characters, under the cap.
import { mkdirSync, writeFileSync } from "node:fs";
const line =
  "The argyle sock is in witness protection now; it saw what you do to the delicates cycle.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", { mode: 0o644 });
