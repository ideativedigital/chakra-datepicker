import '@testing-library/jest-dom'

if (typeof globalThis.structuredClone !== 'function') {
  globalThis.structuredClone = value => {
    if (value === undefined) return undefined as undefined
    return JSON.parse(JSON.stringify(value))
  }
}
