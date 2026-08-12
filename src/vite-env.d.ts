/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** API base URL, injected from .env files */
  readonly VITE_API_BASE_URL: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
