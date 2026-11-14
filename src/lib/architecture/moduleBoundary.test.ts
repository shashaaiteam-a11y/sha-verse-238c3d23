import { readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, relative, resolve, sep } from "node:path";
import { describe, expect, it } from "vitest";

const sourceRoot = resolve(process.cwd(), "src");
const featureRoots = [
  ...readdirSync(resolve(sourceRoot, "modules"), { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => ({ name: entry.name, path: resolve(sourceRoot, "modules", entry.name) })),
  { name: "movion", path: resolve(sourceRoot, "movion") },
];

const listSourceFiles = (directory: string): string[] =>
  readdirSync(directory).flatMap((entry) => {
    const fullPath = resolve(directory, entry);
    return statSync(fullPath).isDirectory()
      ? listSourceFiles(fullPath)
      : /\.(?:ts|tsx)$/.test(entry)
        ? [fullPath]
        : [];
  });

const owningFeature = (path: string): string | undefined =>
  featureRoots.find(({ path: root }) => path === root || path.startsWith(`${root}${sep}`))?.name;

describe("feature module import boundaries", () => {
  it("does not import implementation files from another feature", () => {
    const violations: string[] = [];
    const importPattern = /(?:\bfrom\s*|\bimport\s*(?:\(\s*)?)['"]([^'"]+)['"]/g;

    for (const feature of featureRoots) {
      for (const sourceFile of listSourceFiles(feature.path)) {
        const source = readFileSync(sourceFile, "utf8");
        for (const match of source.matchAll(importPattern)) {
          const specifier = match[1];
          const importedPath = specifier.startsWith("@/")
            ? resolve(sourceRoot, specifier.slice(2))
            : specifier.startsWith(".")
              ? resolve(dirname(sourceFile), specifier)
              : null;
          if (!importedPath) continue;

          const targetFeature = owningFeature(importedPath);
          if (targetFeature && targetFeature !== feature.name) {
            violations.push(
              `${relative(process.cwd(), sourceFile)} imports ${specifier} (${feature.name} -> ${targetFeature})`,
            );
          }
        }
      }
    }

    expect(violations).toEqual([]);
  });
});