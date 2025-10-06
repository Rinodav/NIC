<template>
  <div id="app">
    <h1>Калькулятор с событиями</h1>
    <CalculatorForm />
    <EventsList />
  </div>
</template>

<script setup lang="ts">
import CalculatorForm from '@/components/CalculatorForm.vue'
import EventsList from '@/components/EventsList.vue'
</script>
<style scoped>
.container {
  border: 2px solid white;
  padding: 20px;
  width: 100%;
  .calculator {
    display: flex;
    flex-direction: column;
  }
}

h1 {
  font-weight: 500;
  font-size: 2.6rem;
  position: relative;
  top: -10px;
}

h3 {
  font-size: 1.2rem;
}

.greetings h1,
.greetings h3 {
  text-align: center;
}

@media (min-width: 1024px) {
  .greetings h1,
  .greetings h3 {
    text-align: left;
  }
}
</style>
