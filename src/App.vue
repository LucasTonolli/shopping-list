<script setup lang="ts">
import { ref } from 'vue'
import { useShopping } from './composable/useShopping'
import ShoppingItem from './components/ShoppingItem.vue'
import AddItem from './components/dialogs/AddItem.vue'
import ToastNotification from './components/toasts/ToastNotification.vue'

const { items, addItem, removeItem, toggleItem } = useShopping()

const isModalOpen = ref(false)
const showToast = ref(false)

const handleAddItem = (data: { name: string; quantity?: string; observation?: string }) => {
  addItem(data)
  isModalOpen.value = false
  showToast.value = true
}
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

        <li v-if="items.length === 0" class="empty-state">
          <i class="ri-clipboard-line icon-empty"></i>
          <p>Sua lista está vazia.</p>
          <small>Clique no + para adicionar</small>
        </li>
      </ul>
    </main>

    <button class="fab" @click="isModalOpen = true" aria-label="Adicionar item">
      <i class="ri-add-line"></i>
    </button>

    <AddItem v-if="isModalOpen" @add="handleAddItem" @close="isModalOpen = false" />

    <ToastNotification
      v-if="showToast"
      message="Item adicionado com sucesso!"
      @close="showToast = false"
    />
  </div>
</template>

<style scoped>
/* Container principal com padding extra em baixo para o botão não cobrir o último item */
.app-container {
  max-width: 600px;
  margin: 0 auto;
  padding: 20px;
  padding-bottom: 100px;
  min-height: 100vh;
  position: relative;
}

header {
  text-align: center;
  margin-bottom: 2rem;
}
h1 {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
}

.list-container {
  list-style: none;
  padding: 0;
}

.empty-state {
  text-align: center;
  color: #aaa;
  margin-top: 4rem;
  display: flex;
  flex-direction: column;
  align-items: center;
}
.icon-empty {
  font-size: 3rem;
  margin-bottom: 10px;
  opacity: 0.5;
}

/* Floating Action Button (FAB) */
.fab {
  position: fixed;
  bottom: 24px;
  right: 24px;
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background-color: #42b883;
  color: white;
  border: none;
  font-size: 2rem;
  box-shadow: 0 4px 15px rgba(66, 184, 131, 0.4);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition:
    transform 0.2s,
    background-color 0.2s;
  z-index: 90;
}

.fab:hover {
  transform: scale(1.05);
  background-color: #3aa876;
}
.fab:active {
  transform: scale(0.95);
}

/* Ajuste para desktop: mantém o botão perto da lista, não no canto da tela ultrawide */
@media (min-width: 640px) {
  .fab {
    position: sticky; /* ou absolute relativo ao container */
    float: right;
    bottom: 20px;
    margin-top: -60px; /* truque para ajustar layout flow se necessário, ou use fixed com calc */
    /* Para simplificar no desktop, podemos deixar fixed no canto ou relative.
       Geralmente fixed right funciona bem mesmo em desktop. */
  }
}
</style>
