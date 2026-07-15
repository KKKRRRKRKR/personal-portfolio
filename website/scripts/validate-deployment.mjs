import { readFile, stat } from "node:fs/promises";
import path from "node:path";
import process from "node:process";

const contextArgument = process.argv.find((argument) =>
  argument.startsWith("--context="),
);
const context = contextArgument?.split("=")[1] ?? "production";

if (!new Set(["preview", "production"]).has(context)) {
  throw new Error(`Unsupported deployment context: ${context}`);
}

const websiteRoot = process.cwd();
const outDirectory = path.join(websiteRoot, "out");
const requiredFiles = [
  "index.html",
  "about/index.html",
  "contact/index.html",
  "projects/index.html",
  "projects/compliance-plan-generator/index.html",
  "technical-notes/index.html",
  "resume/index.html",
  "404.html",
  "robots.txt",
  "sitemap.xml",
];

for (const relativePath of requiredFiles) {
  const file = path.join(outDirectory, relativePath);
  const fileStat = await stat(file);
  if (!fileStat.isFile() || fileStat.size === 0) {
    throw new Error(`Required deployment file is empty: ${relativePath}`);
  }
}

const readOutput = (relativePath) =>
  readFile(path.join(outDirectory, relativePath), "utf8");
const home = await readOutput("index.html");
const cpgProject = await readOutput(
  "projects/compliance-plan-generator/index.html",
);
const robots = await readOutput("robots.txt");
const combinedPortfolio = `${home}\n${cpgProject}`;
const forbiddenLocalPatterns = [
  /file:\/\//i,
  /localhost(?::\d+)?/i,
  /C:\\Users\\/i,
];

for (const pattern of forbiddenLocalPatterns) {
  if (pattern.test(combinedPortfolio)) {
    throw new Error(`Local-only value found in public output: ${pattern}`);
  }
}

if (/Open (?:CPG|Compliance Plan Generator)/i.test(cpgProject)) {
  throw new Error("CPG output contains an unsupported live-tool action.");
}

if (context === "preview") {
  if (!robots.includes("Disallow: /")) {
    throw new Error("Preview robots policy must disallow crawling.");
  }
} else {
  if (!robots.includes("Allow: /")) {
    throw new Error("Production robots policy must allow Portfolio crawling.");
  }
}

process.stdout.write(
  `Validated ${context} deployment output.\n`,
);
