import { readFileSync } from 'node:fs';

const css = readFileSync(new URL('../../src/styles/tokens.css', import.meta.url), 'utf8');

/** The hex value of a colour in tokens.css: color('kiremit') → "#a25e38". */
export function color(name) {
  const hex = css.match(new RegExp(`--${name}:\\s*(#[0-9a-f]{6});`, 'i'))?.[1];
  if (!hex) throw new Error(`tokens.css has no hex value for --${name}`);
  return hex;
}
