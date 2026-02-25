import { useCallback, useState } from 'react'

type UseControllableStateProps<T> = {
  value?: T
  defaultValue?: T
  onChange?: (value: T) => void
}

export const useControllableState = <T>({
  value,
  defaultValue,
  onChange
}: UseControllableStateProps<T>) => {
  const [internalValue, setInternalValue] = useState<T | undefined>(defaultValue)
  const isControlled = value !== undefined
  const resolvedValue = isControlled ? value : internalValue

  const setValue = useCallback(
    (nextValue: T) => {
      if (!isControlled) {
        setInternalValue(nextValue)
      }
      onChange?.(nextValue)
    },
    [isControlled, onChange]
  )

  return [resolvedValue, setValue] as const
}
