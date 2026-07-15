import { writeFile } from "node:fs/promises";
import path from "node:path";
import process from "node:process";

const websiteRoot = process.cwd();
const outDirectory = path.join(websiteRoot, "out");
await writeFile(path.join(outDirectory, ".nojekyll"), "", "utf8");
