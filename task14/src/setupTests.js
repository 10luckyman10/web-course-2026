import '@testing-library/jest-dom/vitest'
import { webcrypto } from 'node:crypto'

// crypto.randomUUID нужен model.js; на случай, если в окружении его нет
if (!globalThis.crypto?.randomUUID) {
  Object.defineProperty(globalThis, 'crypto', { value: webcrypto, configurable: true })
}

// Простая замена localStorage, если в окружении он не работает
if (typeof globalThis.localStorage?.clear !== 'function') {
  class MemoryStorage {
    #data = new Map()
    get length() {
      return this.#data.size
    }
    key(i) {
      return [...this.#data.keys()][i] ?? null
    }
    getItem(key) {
      return this.#data.has(key) ? this.#data.get(key) : null
    }
    setItem(key, value) {
      this.#data.set(String(key), String(value))
    }
    removeItem(key) {
      this.#data.delete(key)
    }
    clear() {
      this.#data.clear()
    }
  }
  Object.defineProperty(globalThis, 'localStorage', {
    value: new MemoryStorage(),
    configurable: true,
    writable: true,
  })
}