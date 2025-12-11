import type { ApiError } from '../types/api'

const BASE_URL = import.meta.env.VITE_API_BASE_URL ?? '/api'

async function safeParseJson<T>(response: Response): Promise<T | null> {
  const text = await response.text()
  if (!text) return null
  return JSON.parse(text) as T
}

export async function apiRequest<TResponse>(path: string, init: RequestInit = {}) {
  const response = await fetch(`${BASE_URL}${path}`, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...init.headers,
    },
  })

  const payload = await safeParseJson<TResponse | ApiError>(response)

  if (!response.ok) {
    const errorMessage =
      payload && typeof payload === 'object' && 'message' in payload
        ? (payload as ApiError).message
        : `Request failed (${response.status})`
    throw new Error(errorMessage)
  }

  return payload as TResponse
}

export const api = {
  get: <TResponse>(path: string, init?: RequestInit) =>
    apiRequest<TResponse>(path, { ...init, method: 'GET' }),
  post: <TBody, TResponse>(path: string, body: TBody, init?: RequestInit) =>
    apiRequest<TResponse>(path, {
      method: 'POST',
      body: JSON.stringify(body),
      ...init,
      headers: {
        'Content-Type': 'application/json',
        ...(init?.headers ?? {}),
      },
    }),
}
