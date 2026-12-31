import { describe, expect, it } from "vitest"
import { migrate } from "../../migration-scripts/v116-to-v117"

describe("v116-to-v117 migration", () => {
  it("moves every setting from Gemini 4 Argon to Gemini 4 Neon", () => {
    const configWith = (providerId: string) => ({
      pageTranslation: { providerId, mode: "bilingual" },
      languageDetection: { mode: "llm", providerId },
      selectionToolbar: {
        customActions: [
          { id: "a", providerId },
          { id: "b", providerId: "openai-default" },
        ],
      },
      translationHub: { selectedProviderIds: ["google-translate-default", providerId] },
    })
    const oldConfig = configWith("duet-ai-gemini-4-argon")
    const snapshot = structuredClone(oldConfig)

    const migrated = migrate(oldConfig)

    expect(migrated).toEqual(configWith("duet-ai-gemini-4-neon"))
    expect(oldConfig).toEqual(snapshot)
    expect(migrate(migrated)).toBe(migrated)
  })

  it("leaves other configs and malformed shapes unchanged", () => {
    const config = { pageTranslation: { providerId: "read-frog-free-ai" }, list: [null, 1] }

    expect(migrate(config)).toBe(config)
    expect(migrate(null)).toBeNull()
    expect(migrate({})).toEqual({})
  })
})
