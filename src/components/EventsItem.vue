<template>
  <div class="event-item" :class="`event-${event.type}`">
    <div class="event-header">
      <span class="event-type">{{ eventTypeLabel }}</span>
      <span class="event-time">{{ formattedTime }}</span>
    </div>

    <div class="event-body">
      <div v-if="event.type === 'input'">
        <strong>Поле:</strong> {{ event.data.field }} <br />
        <strong>Значение:</strong> {{ event.data.value }}
      </div>

      <div v-if="event.type === 'submit'">
        <strong>Отправлено:</strong>
        <pre>{{ JSON.stringify(event.data.submitted, null, 2) }}</pre>
        <strong>LocalStorage в момент отправки:</strong>
        <pre>{{ JSON.stringify(event.data.localStorage, null, 2) }}</pre>
      </div>

      <div v-if="event.type === 'response'">
        <strong>Ответ backend:</strong>
        <span :class="event.data.response?.success ? 'success' : 'error'">
          {{ event.data.response?.success ? 'Успешно ✓' : 'Ошибка ✗' }}
        </span>
        <br />
        <strong>LocalStorage после ответа:</strong>
        <pre>{{ JSON.stringify(event.data.localStorage, null, 2) }}</pre>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { Event } from '@/types/types'

const props = defineProps<{
  event: Event
}>()

const eventTypeLabel = computed(() => {
  const labels = {
    input: 'Изменение поля',
    submit: 'Отправка данных',
    response: 'Ответ backend',
  }
  return labels[props.event.type]
})

const formattedTime = computed(() => {
  const date = new Date(props.event.timestamp)
  return date.toLocaleTimeString('ru-RU')
})
</script>

<style scoped>
.event-item {
  border: 1px solid #ddd;
  padding: 12px;
  margin-bottom: 10px;
}

.event-header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 8px;
  font-weight: bold;
}

.event-type {
  color: #42b983;
}

.event-time {
  font-size: 12px;
}

.event-body {
  font-size: 14px;
  color: black;
}

.event-body pre {
  padding: 8px;
  border: 1px solid #ddd;
  overflow-x: auto;
  font-size: 12px;
  margin: 4px 0;
}

.success {
  color: green;
  font-weight: bold;
}

.error {
  color: red;
  font-weight: bold;
}

.event-input {
  border-left: 3px solid #42b983;
}

.event-submit {
  border-left: 3px solid #ffa500;
}

.event-response {
  border-left: 3px solid #3498db;
}
</style>
