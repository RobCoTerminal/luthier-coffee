/**
 * The address of the test site while `npm run onizleme` builds it; empty in
 * every other build. The test site says it is one, stays out of search
 * engines and leaves out the legal pages, which are still drafts.
 */
export const onizleme: string = import.meta.env.ONIZLEME ?? '';
