import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import {
  stations,
  sampleDates,
  sampleHours,
  sampleBoard,
  boardRoot,
  boardPath,
  type Station,
} from "../../shared/sample-board";

const target = process.argv[2];
if (target !== "web/out-demo" && target !== "web/public")
  throw Error("Choose web/out-demo or web/public");
const directory = join(target, boardRoot);
const codes = Object.keys(stations) as Station[];
for (const code of codes) {
  for (const day of sampleDates) {
    mkdirSync(join(directory, code, day), { recursive: true });
    for (const hour of sampleHours) {
      const body = JSON.stringify(sampleBoard(code, day, hour), null, 2) + "\n";
      writeFileSync(join(target, boardPath(code, day, hour)), body);
      if (day === sampleDates[0] && hour === 9)
        writeFileSync(join(directory, code + ".json"), body);
    }
  }
}
writeFileSync(
  join(directory, "index.json"),
  JSON.stringify(
    {
      synthetic: true,
      stations,
      dates: sampleDates,
      hours: sampleHours,
      timezone: "Europe/London",
      example: boardPath("CBG", "2027-01-01", 9),
      path: boardRoot + "/{crs}/{YYYY-MM-DD}/{HH}.json",
    },
    null,
    2,
  ) + "\n",
);
