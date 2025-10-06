import { ref, watch } from 'vue'
import type { LocalStorageData } from '@/types/types'

export function useLocalStorage() {
  const STORAGE_KEY = 'calculatorData'

  const data = ref<LocalStorageData | null>(null)

  function load(): LocalStorageData | null {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        const parsed = JSON.parse(stored)
        data.value = parsed
        return parsed
      }
    } catch (error) {
      console.error('Ошибка чтения localStorage:', error)
    }
    return null
  }

  function save(storageData: LocalStorageData): boolean {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(storageData))
      data.value = storageData
      return true
    } catch (error) {
      console.error('Ошибка записи в localStorage:', error)
      return false
    }
  }

  function clear(): void {
    try {
      localStorage.removeItem(STORAGE_KEY)
      data.value = null
    } catch (error) {
      console.error('Ошибка очистки localStorage:', error)
    }
  }

  function getJson(): string {
    return data.value ? JSON.stringify(data.value, null, 2) : 'пусто'
  }

  load()

  return {
    data,
    load,
    save,
    clear,
    getJson,
  }
}
