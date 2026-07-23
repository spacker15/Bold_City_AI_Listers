// ---------------------------------------------------------------------------
// AI abstraction layer.
//
// By default Sentinel AI runs fully offline with deterministic MOCK responses
// grounded in the synthetic evidence set — no API key required.
//
// If an LLM key is provided (VITE_LLM_API_KEY) the layer *could* route through
// a real model. For the hackathon prototype we keep generation grounded and
// structured; the mock path is the supported, key-free default.
//
// All generators return structured objects with an explicit `grounding`
// (the evidence used) and `confidence`, supporting explainability + auditability.
// ---------------------------------------------------------------------------

export interface AIResult<T> {
  mode: 'mock' | 'llm'
  confidence: number
  grounding: string[]
  data: T
}

export const AI_MODE: 'mock' | 'llm' =
  (import.meta.env.VITE_LLM_API_KEY as string | undefined) ? 'llm' : 'mock'

/** Simulate async generation so the UI can show a realistic "generating" state. */
export function generate<T>(
  builder: () => { data: T; confidence: number; grounding: string[] },
  delayMs = 650,
): Promise<AIResult<T>> {
  return new Promise((resolve) => {
    const start = Date.now()
    const tick = () => {
      if (Date.now() - start >= delayMs) {
        const { data, confidence, grounding } = builder()
        resolve({ mode: AI_MODE, confidence, grounding, data })
      } else {
        requestAnimationFrame(tick)
      }
    }
    requestAnimationFrame(tick)
  })
}

export const CONFIDENCE_LABEL = (c: number): string => {
  if (c >= 85) return 'High confidence'
  if (c >= 65) return 'Moderate confidence'
  return 'Low confidence'
}
