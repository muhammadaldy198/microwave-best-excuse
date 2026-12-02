import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
// pottery, not heating
const line = "I spun your cold soup like a pottery wheel for three minutes; if you wanted it hot, you should have brought clay.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
chmodSync("/output/entry.txt", 0o644);
