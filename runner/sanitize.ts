// Redact obvious secrets before persisting or displaying Kane text (NFR-001).
export function sanitize(text: string | null | undefined): string | null {
  if (typeof text !== "string") return null;
  return text
    .replace(/\b[A-Fa-f0-9]{32,}\b/g, "[REDACTED]") // long hex tokens
    .replace(/\b(?:sk|pk|ghp|gho|xox[baprs])[-_][A-Za-z0-9]{10,}\b/g, "[REDACTED]") // key prefixes
    .replace(
      /((?:access[_-]?key|api[_-]?key|token|password|secret|authorization)\s*[=:]\s*)\S+/gi,
      "$1[REDACTED]"
    );
}
