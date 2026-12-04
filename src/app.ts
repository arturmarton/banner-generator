import { Hono } from "hono";
import { renderBanner } from "./banner.js";
import { getProject } from "./project.js";

export const app = new Hono();

app.get("/", async (c) => {
  const params = new URL(c.req.url).searchParams;
  for (const key of params.keys()) {
    if (key !== "project" && key !== "version") {
      return c.json({ error: "Only project and version query parameters are supported" }, 400);
    }
  }

  const id = params.get("project");
  if (!id || !/^[a-z0-9][a-z0-9._-]{0,254}$/i.test(id)) {
    return c.json({ error: "project must be a valid project folder name" }, 400);
  }

  try {
    const project = await getProject(id);
    if (!project) return c.json({ error: "Project not found" }, 404);

    const svg = renderBanner(project, params.get("version") ?? "");
    return c.body(svg, 200, {
      "Content-Type": "image/svg+xml; charset=utf-8",
      "X-Content-Type-Options": "nosniff",
      "Content-Security-Policy": "default-src 'none'; img-src data:; style-src 'unsafe-inline'; sandbox",
    });
  } catch (error) {
    console.error(`Failed to load banner for project ${id}:`, error);
    return c.json({ error: "Unable to generate project banner" }, 500);
  }
});

export default app;
