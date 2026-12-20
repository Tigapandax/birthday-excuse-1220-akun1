// thinking: The funniest excuse admits guilt sideways instead of a generic sorry.
// thinking: Remembering too early and filing it as done is a specific, human failure mode.
// thinking: Ending on eating the cake in their honor adds a visual punchline under 160 chars.
// thinking_revised: Trimmed any reminder-app setup; the premature-remembering premise lands faster on its own.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "I didn't forget your birthday — I remembered it so hard yesterday that my brain filed it under 'done,' complete with a cake I ate in your honor.";

if (entry.length > 200) throw new Error(`entry too long: ${entry.length}/200`);
if (entry.includes("\n")) throw new Error("entry must be a single line");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n");
console.log(entry);
console.log(`chars: ${entry.length}/200`);
