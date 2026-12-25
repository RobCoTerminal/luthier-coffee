import { teyit } from '~/data/site';

/** Spread onto the element that shows an unconfirmed fact: outlined in dev builds only. */
export const markTeyit = (key: string) =>
  import.meta.env.DEV && key in teyit ? { 'data-teyit': key, title: teyit[key] } : {};
