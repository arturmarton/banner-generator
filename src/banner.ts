import { renderBackground } from "./background.js";
import type { Project } from "./project.js";

const text = "#f6f7f8";
const muted = "#d4d7de";
const badgeBorder = "#b07b8d";
const badgeText = "#f2dce4";

function svgText(value: string, maxLength: number): string {
  return Array.from(value).slice(0, maxLength).join("")
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\ufffe\uffff]/g, "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function renderBanner(project: Project, version: string): string {
  const width = 734;
  const height = 200;
  const title = svgText(project.name, 80);
  const description = svgText(project.description, 160);
  const versionText = svgText(version, 30);

  // textLength only applies when needed, keeping short strings at their natural width.
  const fit = (value: string, limit: number, width: number) =>
    Array.from(value.replace(/&(?:amp|lt|gt|quot|apos);/g, "x")).length > limit
      ? ` textLength="${width}" lengthAdjust="spacingAndGlyphs"`
      : "";
  const badge = versionText
    ? `
  <rect x="602" y="18" width="99" height="37" rx="7" fill="#251d28" stroke="${badgeBorder}"/>
  <text x="651.5" y="43" text-anchor="middle" fill="${badgeText}" font-family="Arial, sans-serif" font-size="21" font-weight="700"${fit(versionText, 7, 85)}>${versionText}</text>`
    : "";

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="banner-title banner-description">
  <title id="banner-title">${title}</title><desc id="banner-description">${description}</desc>
  ${renderBackground(project.backgroundHref, width, height)}${badge}
  <text x="33" y="119" fill="${text}" font-family="Georgia, serif" font-size="50" font-weight="700"${fit(title, 19, 500)}>${title}</text>
  <text x="35" y="149" fill="${muted}" font-family="Arial, sans-serif" font-size="18"${fit(description, 55, 500)}>${description}</text>
  <image href="${project.iconHref}" x="600" y="75" width="103" height="103" preserveAspectRatio="xMidYMid meet"/>
</svg>`;
}
