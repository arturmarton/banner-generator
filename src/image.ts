import type { Dirent } from "node:fs";
import { readFile } from "node:fs/promises";

const imageTypes = {
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  webp: "image/webp",
  gif: "image/gif",
  svg: "image/svg+xml",
};

export async function readProjectImage(folder: URL, files: Dirent[], name: "background" | "icon"): Promise<string> {
  const matches = Object.entries(imageTypes).filter(([extension]) =>
    files.some((file) => file.name === `${name}.${extension}` && file.isFile()),
  );
  if (matches.length !== 1) throw new Error(`Expected exactly one ${name} image`);

  const [[extension, mimeType]] = matches;
  const image = await readFile(new URL(`${name}.${extension}`, folder));
  return `data:${mimeType};base64,${image.toString("base64")}`;
}
