import { renderHook } from '@testing-library/react'

import { useFormattedFileSize } from './useFormattedFileSize'

describe('useFormattedFileSize hook', () => {
  test('должен вернуть "0 КБ" при 0 байтах', () => {
    const { result } = renderHook(useFormattedFileSize)

    expect(result.current(0)).toBe('0 КБ')
  })

  test('должен вернуть "1 КБ" при 100 байтах', () => {
    const { result } = renderHook(useFormattedFileSize)

    expect(result.current(100)).toBe('1 КБ')
  })

  test('должен вернуть целое число КБ', () => {
    const { result } = renderHook(useFormattedFileSize)

    expect(result.current(15360)).toBe('15 КБ')
  })

  test('должен вернуть дробное число КБ', () => {
    const { result } = renderHook(useFormattedFileSize)

    expect(result.current(25800)).toBe('25,2 КБ')
  })

  test('должен вернуть 1 МБ', () => {
    const { result } = renderHook(useFormattedFileSize)

    expect(result.current(1048576)).toBe('1 МБ')
  })

  test('должен вернуть целое число МБ', () => {
    const { result } = renderHook(useFormattedFileSize)

    expect(result.current(5242880)).toBe('5 МБ')
  })

  test('должен вернуть дробное число МБ', () => {
    const { result } = renderHook(useFormattedFileSize)

    expect(result.current(6000000)).toBe('5,7 МБ')
  })
})
