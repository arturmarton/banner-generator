import { readFile, readdir } from "node:fs/promises";
import { readProjectImage } from "./image.js";

export interface Project {
  name: string;
  description: string;
  backgroundHref: string;
  iconHref: string;
}

const projects = new URL("../projects/", import.meta.url);

export async function getProject(id: string): Promise<Project | undefined> {
  const folder = new URL(`${id}/`, projects);
  const files = await readdir(folder, { withFileTypes: true }).catch((error: NodeJS.ErrnoException) => {
    if (error.code === "ENOENT" || error.code === "ENOTDIR") return undefined;
    throw error;
  });
  if (!files) return undefined;

  const info: unknown = JSON.parse(await readFile(new URL("project.json", folder), "utf8"));
  if (
    !info || typeof info !== "object" ||
    !("name" in info) || typeof info.name !== "string" || !info.name.trim() ||
    !("description" in info) || typeof info.description !== "string"
  ) {
    throw new Error("project.json must contain a non-empty name and a description string");
  }

  const [backgroundHref, iconHref] = await Promise.all([
    readProjectImage(folder, files, "background"),
    readProjectImage(folder, files, "icon"),
  ]);
  return { name: info.name, description: info.description, backgroundHref, iconHref };
}
