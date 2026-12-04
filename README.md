![Banner Generator](https://artur-banner-generator.vercel.app/?project=banner-generator&version=v0.1.0)

# Banner Generator

A Hono service that generates SVG banners for project READMEs, documentation, and websites. The service reads project metadata and artwork from `projects/` and embeds both images in each banner.

## Add a project

Create a folder under `projects/`. Its name becomes the `project` query parameter. Use up to 255 ASCII letters, digits, periods, underscores, and hyphens, starting with a letter or digit.

```text
projects/
└── my-project/
    ├── project.json
    ├── background.png
    └── icon.svg
```

Put the display name and description in `project.json`.

```json
{
  "name": "My Project",
  "description": "A short project description."
}
```

Add one image named `background` and one named `icon`, each with a `.png`, `.jpg`, `.jpeg`, `.webp`, `.gif`, or `.svg` extension. The background fills the 900 × 200 banner, and the icon fits in a square on the right. Keep `projects/` alongside `dist/` when deploying the built service.

For SVG backgrounds, set `preserveAspectRatio="xMidYMid slice"` on the root `<svg>` so the artwork fills the banner when their aspect ratios differ.

Both images are embedded in the SVG. Anyone who can access a banner can retrieve its artwork from the SVG.

## Request a banner

Run `pnpm install` and `pnpm dev` to try the included example.

```text
http://localhost:3000/?project=example&version=v1.0.0
```

| Parameter | Description                                                               |
| --------- | ------------------------------------------------------------------------- |
| `project` | Required folder name under `projects/`.                                   |
| `version` | Optional version badge text. Omit it or leave it empty to hide the badge. |

Use the deployed service URL to embed a banner in Markdown.

```markdown
![My Project banner](https://your-server.example/?project=my-project&version=v1.0.0)
```

The service returns HTTP 400 for invalid query parameters, 404 for an unknown project, and 500 for an incomplete or invalid project configuration.
