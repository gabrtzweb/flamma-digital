import enUS from "./en-us.json";
import ptBR from "./pt-br.json";

export type Lang = "en-us" | "pt-br";

export const dictionaries = {
  "en-us": enUS,
  "pt-br": ptBR,
} as const;

export function getTranslation(lang: Lang, key: string): string | undefined {
  const parts = key.split(".");
  let current: unknown = dictionaries[lang];
  for (const part of parts) {
    if (current == null || typeof current !== "object") return undefined;
    current = (current as Record<string, unknown>)[part];
  }
  return typeof current === "string" ? current : undefined;
}
