import { setHours, startOfDay } from 'date-fns'

export const arrayRange = (startOrLength: number, endExclusive?: number): number[] => {
  if (typeof endExclusive === 'number') {
    const length = Math.max(0, endExclusive - startOrLength)
    return Array.from({ length }, (_, index) => startOrLength + index)
  }

  const length = Math.max(0, startOrLength)
  return Array.from({ length }, (_, index) => index)
}

export const capitalize = (value: string) => {
  if (!value.length) return value
  return `${value.charAt(0).toUpperCase()}${value.slice(1)}`
}

export const dataAttr = (condition?: boolean | null) => (condition ? true : undefined)

export const normalizeDate = (date: Date) => setHours(startOfDay(date), 12)
