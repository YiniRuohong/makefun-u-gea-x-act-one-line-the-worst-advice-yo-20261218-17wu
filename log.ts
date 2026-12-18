// Small formatting helpers shared by main.ts and selftest.ts.
export const label = (name: string): string => `[${name}]`;

export const count = (n: number, max = 199): string => `${n}/${max} chars`;

export const meter = (n: number, max = 199): string => {
  const filled = Math.min(20, Math.round((n / max) * 20));
  return `${"#".repeat(filled)}${".".repeat(20 - filled)}`;
};