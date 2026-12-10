/** Which environment this build is for. Set by scripts/release.mjs (or NEXT_PUBLIC_RELEASE_ENV). */
export type ReleaseEnv = 'development' | 'qa' | 'production';

export const release = {
  env: (process.env.NEXT_PUBLIC_RELEASE_ENV as ReleaseEnv) || 'development',
  version: process.env.NEXT_PUBLIC_APP_VERSION || 'dev',
  builtAt: process.env.NEXT_PUBLIC_BUILD_TIME || '',
};

/** Only the production build may be indexed by search engines. */
export const indexable = release.env === 'production';
