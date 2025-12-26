<script setup lang="ts">
import { reactive, onMounted, ref } from 'vue'

const emit = defineEmits<{
  add: [data: { name: string; quantity?: string; observation?: string }]
  close: []
}>()

const dialogRef = ref<HTMLDialogElement | null>(null)
const nameInputRef = ref<HTMLInputElement | null>(null)
const isClosing = ref(false)

const form = reactive({
  name: '',
  quantity: '',
  observation: '',
})

onMounted(() => {
  dialogRef.value?.showModal()
  nameInputRef.value?.focus()
})

const startClose = () => {
  isClosing.value = true
}

const handleNativeClose = (e: Event) => {
  e.preventDefault()
  startClose()
}

const onAnimationEnd = () => {
  if (!isClosing.value) return

  dialogRef.value?.close()
  isClosing.value = false
  emit('close')
}
const handleSubmit = () => {
  if (!form.name.trim()) return

  emit('add', {
    name: form.name,
    quantity: form.quantity,
    observation: form.observation,
  })
}
</script>

<template>
  <dialog
    ref="dialogRef"
    class="native-dialog"
    :class="{ closing: isClosing }"
    @cancel="handleNativeClose"
    @close="handleNativeClose"
    @click.self="startClose"
    @animationend="onAnimationEnd"
  >
    <div class="dialog-content">
      <div class="modal-header">
        <h3>Adicionar item</h3>
        <button class="btn-close" type="button" @click="startClose">
          <i class="ri-close-line"></i>
        </button>
      </div>

      <form @submit.prevent="handleSubmit">
        <label for="item">Item</label>
        <input
          id="item"
          type="text"
          v-model="form.name"
          placeholder="Ex: Café"
          class="input-field"
          required
        />
        <label for="observation">Observação</label>
        <input
          id="observation"
          type="text"
          v-model="form.observation"
          placeholder="Ex: Marca tal"
          class="input-field"
        />

        <button type="submit" class="btn-save"><i class="ri-save-3-line"></i> Salvar</button>
      </form>
    </div>
  </dialog>
</template>

<style scoped>
.native-dialog {
  border: none;
  border-radius: 16px 16px 0 0;
  padding: 0; /* O padding vai no container interno */
  width: 100%;
  max-width: unset;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
  margin-top: auto;
  /* Animação de entrada suave */
  animation: slide-up 0.5s forwards;
}

.native-dialog.closing {
  /* Animação de Saída: Rodamos a animação reversa ou uma nova */
  animation: slide-down 0.2s ease-in forwards;
}

/* O fundo escuro nativo */
.native-dialog::backdrop {
  background-color: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(2px);
  animation: fadeIn 0.2s ease-out;
}

.dialog-content {
  padding: 20px;
  background: white;
}

/* --- Mesmos estilos de antes --- */
.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}
.modal-header h3 {
  margin: 0;
  color: #333;
}
.btn-close {
  background: none;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
  color: #666;
}

label {
  display: block;
  font-size: 0.85rem;
  font-weight: bold;
  color: #555;
  margin-bottom: 5px;
  margin-top: 10px;
}
.input-field {
  width: 100%;
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 1rem;
}
.row {
  display: flex;
  gap: 10px;
}
.col {
  flex: 1;
}
.col-2 {
  flex: 2;
}

.btn-save {
  width: 100%;
  margin-top: 20px;
  padding: 14px;
  background-color: #42b883;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: bold;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  cursor: pointer;
}
@keyframes slide-up {
  from {
    transform: translateY(100%); /* Começa 100% escondido para baixo */
  }
  to {
    transform: translateY(0); /* Termina na posição original (0) */
  }
}

@keyframes slide-down {
  from {
    transform: translateY(0);
  }
  to {
    transform: translateY(100%);
  }
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@media (min-width: 600px) {
  .native-dialog {
    /* Volta a ser um modal centralizado */
    margin: auto;
    width: 90%;
    max-width: 450px; /* Limite de largura elegante */
    border-radius: 16px; /* Arredonda tudo */

    /* Muda a animação para um "pop" ou "fade" */
    animation: pop-in 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  }

  @keyframes pop-in {
    from {
      transform: scale(0.9);
      opacity: 0;
    }
    to {
      transform: scale(1);
      opacity: 1;
    }
  }

  .native-dialog.closing {
    animation: pop-out 0.2s ease-in forwards;
  }

  @keyframes pop-out {
    from {
      transform: scale(1);
      opacity: 1;
    }
    to {
      transform: scale(0.9);
      opacity: 0;
    }
  }
}
</style>
