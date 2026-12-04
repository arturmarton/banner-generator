export function renderBackground(imageHref: string, width: number, height: number): string {
  return `<defs>
    <clipPath id="background-clip"><rect width="${width}" height="${height}" rx="8"/></clipPath>
    <linearGradient id="background-shade">
      <stop stop-color="#090d12" stop-opacity=".87"/>
      <stop offset=".59" stop-color="#090d12" stop-opacity=".74"/>
      <stop offset="1" stop-color="#090d12" stop-opacity=".19"/>
    </linearGradient>
  </defs>
  <rect width="${width}" height="${height}" rx="8" fill="#14201c"/>
  <image href="${imageHref}" width="${width}" height="${height}" preserveAspectRatio="xMidYMid slice" clip-path="url(#background-clip)"/>
  <rect width="${width}" height="${height}" rx="8" fill="url(#background-shade)"/>`;
}
