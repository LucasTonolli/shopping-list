<script setup lang="ts">
import { useShopping } from './composable/useShopping'
import ShoppingInput from './components/ShoppingInput.vue'
import ShoppingItem from './components/ShoppingItem.vue'

const { items, addItem, removeItem, toggleItem } = useShopping()
</script>

<template>
  <div class="app-container">
    <header>
      <h1>Lista de compras 🛒</h1>
    </header>

    <main>
      <ShoppingInput @add="addItem" />

      <ul class="list-container">
        <ShoppingItem
          v-for="item in items"
          :key="item.id"
          :item="item"
          @toggle="toggleItem"
          @remove="removeItem"
        />

        <li v-if="items.length === 0" class="empty-state">Sua lista está vazia</li>
      </ul>
    </main>
  </div>
</template>

<style scoped>
:root {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
  color: #2c3e50;
  background-color: #f4f4f4;
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  line-height: 1.6;
}
</style>

<style scoped>
/* Estilos específicos do Layout do App */
.app-container {
  max-width: 600px; /* Limite para não ficar esticado em Desktop */
  margin: 0 auto;
  padding: 20px;
  min-height: 100vh;
}

header {
  text-align: center;
  margin-bottom: 2rem;
}

h1 {
  font-size: 1.8rem;
  color: #35495e;
}

.list-container {
  list-style: none;
  padding: 0;
}

.empty-state {
  text-align: center;
  color: #888;
  margin-top: 2rem;
  font-style: italic;
}
</style>
