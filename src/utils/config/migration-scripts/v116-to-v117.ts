/**
 * Migration script from v116 to v117
 * - Gemini 4 Neon replaces Gemini 4 Argon in the built-in AI. Every setting
 *   that names the Argon provider now names the Neon one; left alone, the
 *   config would fail validation because the old provider id is gone.
 *
 * Idempotent: a config that needs no change is returned by identity.
 *
 * IMPORTANT: The ids are hardcoded inline. Migration scripts are frozen
 * snapshots - never import constants, helpers, or shared types.
 */
export function migrate(oldConfig: any): any {
  return replaceProviderId(oldConfig)
}

function replaceProviderId(value: any): any {
  if (value === "duet-ai-gemini-4-argon") return "duet-ai-gemini-4-neon"
  if (!value || typeof value !== "object") return value

  if (Array.isArray(value)) {
    const items = value.map(replaceProviderId)
    return items.some((item, index) => item !== value[index]) ? items : value
  }

  const entries = Object.entries(value).map(([key, item]) => [key, replaceProviderId(item)])
  return entries.some(([key, item]) => item !== value[key as string])
    ? Object.fromEntries(entries)
    : value
}
