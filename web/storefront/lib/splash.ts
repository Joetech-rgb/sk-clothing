/** The opening splash. Its length lives here, in one place, so it is easy to change. */
export const SPLASH_KEY = "sk.splash.v1";
export const SPLASH_MS = 2000;
export const FADE_MS = 500;

/** Play once per browser session, and never for people who ask their device for less motion. */
export function shouldShowSplash(seen: string | null, reducedMotion: boolean): boolean {
  return !reducedMotion && seen === null;
}
