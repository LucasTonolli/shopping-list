<script setup lang="ts">
import { ref } from 'vue'
import { useShopping } from './composable/useShopping'
import ShoppingItem from './components/ShoppingItem.vue'
import AddItem from './components/dialogs/AddItem.vue'
import ToastNotification from './components/toasts/ToastNotification.vue'

const { items, addItem, removeItem, toggleItem, clear } = useShopping()

const isModalOpen = ref(false)

const toast = ref({
  show: false,
  message: '',
  type: 'success' as 'success' | 'error' | 'warning' | 'info',
})

const showNotification = (
  message: string,
  type: 'success' | 'error' | 'warning' | 'info' = 'success',
) => {
  console.log(message, type)
  toast.value = {
    show: true,
    message,
    type,
  }

  console.log(toast.value)
}

const handleAddItem = (data: { name: string; quantity?: string; observation?: string }) => {
  addItem(data)
  isModalOpen.value = false
  showNotification('Item adicionado com sucesso!', 'success')
}

const handleClear = () => {
  if (items.value.length === 0) return
  if (confirm('Tem certeza que deseja apagar TODA a lista?')) {
    clear()
    showNotification('Lista limpa com sucesso!', 'info') // Se você tiver o toast
  }
}
</script>

<template>
  <div class="app-container">
    <header class="app-header">
      <h1>
        <i class="ri-shopping-basket-2-line" style="color: #42b883"></i>
        Lista de compras
      </h1>

      <button
        v-if="items.length > 0"
        @click="handleClear"
        class="btn-clear-all"
        title="Limpar lista"
      >
        Limpar <i class="ri-delete-bin-line"></i>
      </button>
    </header>

    <main>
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
      v-if="toast.show"
      :message="toast.message"
      :type="toast.type"
      @close="toast.show = false"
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

.app-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}

h1 {
  /* Remova o margin ou ajuste conforme necessário */
  margin: 0;
  font-size: 1.5rem; /* Ajuste leve para caber no celular com o botão */
}

.btn-clear-all {
  background: transparent;
  border: 1px solid #ff4d4d;
  color: #ff4d4d;
  padding: 8px 12px;
  border-radius: 8px;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 6px;
  transition: all 0.2s;
}

.btn-clear-all:hover {
  background-color: #ff4d4d;
  color: white;
}

.btn-clear-all:active {
  transform: scale(0.95);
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
