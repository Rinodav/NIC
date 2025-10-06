<template>
  <div class="calculator">
    <div class="inputs">
      <input
        type="number"
        placeholder="Цена"
        :value="price"
        @input="handleInput('price', $event)"
      />
      <input
        type="number"
        placeholder="Количество"
        :value="qty"
        @input="handleInput('qty', $event)"
      />
      <input
        type="number"
        placeholder="Сумма"
        :value="amount"
        @input="handleInput('amount', $event)"
      />
      <button @click="handleSubmit" :disabled="isSubmitting">
        {{ isSubmitting ? 'Отправка...' : 'Отправить' }}
      </button>
    </div>

    <div class="labels">
      <div>Цена: {{ price }}</div>
      <div>Количество: {{ qty }}</div>
      <div>Сумма: {{ amount }}</div>
      <div>LocalStorage: {{ localStorageJson }}</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useCalculatorStore } from '@/stores/calculator'
import { useLocalStorage } from '@/composables/useLocalStorage'
import { useDebounceFn } from '@vueuse/core'

const store = useCalculatorStore()
const storage = useLocalStorage()

const price = computed(() => store.price)
const qty = computed(() => store.qty)
const amount = computed(() => store.amount)

const isSubmitting = ref(false)

const localStorageJson = computed(() => storage.getJson())

const debouncedUpdate = useDebounceFn((field: 'price' | 'qty' | 'amount', value: number) => {
  store.updateField(field, value)
}, 300)

function handleInput(field: 'price' | 'qty' | 'amount', event: Event) {
  const target = event.target as HTMLInputElement
  const value = parseFloat(target.value) || 0

  if (field === 'price') store.price = value
  else if (field === 'qty') store.qty = value
  else store.amount = value

  debouncedUpdate(field, value)
}

async function handleSubmit() {
  if (isSubmitting.value) return

  isSubmitting.value = true
  await store.submitData()
  isSubmitting.value = false
}
</script>

<style scoped>
.calculator {
  margin-bottom: 20px;
}

.inputs {
  display: flex;
  gap: 10px;
  margin-bottom: 10px;
}

.inputs input {
  padding: 8px;
  border: 1px solid #ccc;
}

.inputs button {
  padding: 8px 16px;
  background: #42b983;
  color: white;
  border: none;
  cursor: pointer;
}

.inputs button:disabled {
  background: #ccc;
  cursor: not-allowed;
}

.labels {
  display: flex;
  gap: 20px;
}

.labels > div {
  font-size: 14px;
}
</style>
