// The site is served from https://callumjones1.github.io/isel-van-zyl-website/,
// so every path needs this prefix. If it moves to a custom domain, set this to ''
// (and add public/CNAME).
export const BASE_PATH = '/isel-van-zyl-website'

export function assetUrl(path) {
  if (!path || path.startsWith('http://') || path.startsWith('https://')) return path
  return `${BASE_PATH}${path}`
}
