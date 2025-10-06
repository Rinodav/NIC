import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { CalculatorState, Event, LocalStorageData } from '@/types/types'
import { useLocalStorage } from '@/composables/useLocalStorage'

export const useCalculatorStore = defineStore('calculator', () => {
  const storage = useLocalStorage()

  const price = ref(0)
  const qty = ref(0)
  const amount = ref(0)
  const counter = ref(0)

  const lastChangedField = ref<'price' | 'qty' | 'amount'>('amount')

  const events = ref<Event[]>([])
  let eventIdCounter = 0

  const state = computed<CalculatorState>(() => ({
    price: price.value,
    qty: qty.value,
    amount: amount.value,
    counter: counter.value,
  }))

  const localStorageData = computed<LocalStorageData | null>(() => storage.data.value)

  function addEvent(type: Event['type'], data: Event['data']) {
    const event: Event = {
      id: ++eventIdCounter,
      type,
      timestamp: Date.now(),
      data: {
        ...data,
        localStorage: localStorageData.value,
      },
    }
    events.value.unshift(event)
  }

  function recalculate(changedField: 'price' | 'qty' | 'amount') {
    const previousField = lastChangedField.value
    lastChangedField.value = changedField

    if (changedField === 'price' || changedField === 'qty') {
      if (previousField === 'amount') {
        amount.value = price.value * qty.value
      } else if (changedField === 'price') {
        qty.value = price.value !== 0 ? amount.value / price.value : 0
      } else {
        price.value = qty.value !== 0 ? amount.value / qty.value : 0
      }
    } else if (changedField === 'amount') {
      if (previousField === 'price') {
        price.value = qty.value !== 0 ? amount.value / qty.value : 0
      } else {
        qty.value = price.value !== 0 ? amount.value / price.value : 0
      }
    }
  }

  function updateField(field: 'price' | 'qty' | 'amount', value: number) {
    if (field === 'price') price.value = value
    else if (field === 'qty') qty.value = value
    else amount.value = value

    recalculate(field)

    addEvent('input', {
      field,
      value,
    })
  }

  async function submitData() {
    counter.value++

    const dataToSubmit: CalculatorState = {
      price: price.value,
      qty: qty.value,
      amount: amount.value,
      counter: counter.value,
    }

    addEvent('submit', {
      submitted: dataToSubmit,
    })

    await new Promise((resolve) => setTimeout(resolve, 1000))

    const success = amount.value % 2 === 0

    if (success) {
      const saved: LocalStorageData = {
        counter: dataToSubmit.counter,
        price: dataToSubmit.price,
        qty: dataToSubmit.qty,
        amount: dataToSubmit.amount,
      }
      storage.save(saved)
    }

    addEvent('response', {
      response: { success },
    })

    return success
  }

  return {
    price,
    qty,
    amount,
    counter,
    events,

    state,
    localStorageData,

    updateField,
    submitData,

    clearStorage: storage.clear,
  }
})
