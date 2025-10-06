<template>
  <div class="event-list">
    <h3>События ({{ events.length }})</h3>

    <div v-if="events.length === 0" class="empty">Событий пока нет. Начните вводить данные.</div>

    <div v-else class="events-container">
      <EventsItem v-for="event in events" :key="event.id" :event="event" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useCalculatorStore } from '@/stores/calculator'
import EventsItem from './EventsItem.vue'

const store = useCalculatorStore()

const events = computed(() => store.events)
</script>

<style scoped>
.event-list {
  margin-top: 20px;
}

.event-list h3 {
  margin-bottom: 12px;
}

.events-container {
  border: 1px solid #ccc;
  padding: 12px;
  max-height: 500px;
  overflow-y: auto;
  background: white;
}

.empty {
  padding: 20px;
  text-align: center;
  color: #999;
  border: 1px solid #ddd;
  background: #f5f5f5;
}
</style>
