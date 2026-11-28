export const $ = s => document.querySelector(s);
export const $$ = s => document.querySelectorAll(s);
export const A = p => import.meta.env.BASE_URL + p;
export const L = (a, b, t) => a + (b - a) * t;
