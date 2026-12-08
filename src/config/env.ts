import 'dotenv/config';

function getUrl(name: string, defaultValue: string): string {
  const value = process.env[name]?.trim() || defaultValue;
  const url = new URL(value);

  if (url.protocol !== 'https:' && url.protocol !== 'http:') {
    throw new Error(`${name} must use HTTP or HTTPS`);
  }

  return url.toString().replace(/\/+$/, '');
}

export const env = {
  githubUiUrl: getUrl('GITHUB_BASE_URL', 'https://github.com'),
  githubApiUrl: getUrl('GITHUB_API_URL', 'https://api.github.com'),
  githubToken: process.env.GITHUB_TOKEN?.trim() || undefined,
  runDestructiveTests: process.env.RUN_DESTRUCTIVE_TESTS === 'true',
} as const;
