<script setup lang="ts">
import { reactive } from 'vue'

const emit = defineEmits<{
  (e: 'add', data: { name: string; quantity?: string; observation?: string }): void
}>()

const form = reactive({
  name: '',
  quantity: '',
  observation: '',
})

const handleSubmit = () => {
  if (!form.name.trim()) return

  emit('add', {
    name: form.name,
    quantity: form.quantity,
    observation: form.observation,
  })
  form.name = ''
  form.quantity = ''
  form.observation = ''
}
</script>

<template>
  <form @submit.prevent="handleSubmit" class="add-card">
    <div class="row-main">
      <input
        type="text"
        v-model="form.name"
        placeholder="Produto(ex:Arroz)"
        class="input-field"
        required
      />

      <input type="text" v-model="form.quantity" placeholder="Quantidade" class="input-field" />
    </div>

    <div class="row-secondary">
      <input
        type="text"
        v-model="form.observation"
        placeholder="Obs: Marca tal"
        class="input-fiel observation-input"
      />
      <button type="submit" class="btn-add">Adicionar</button>
    </div>
  </form>
</template>

<style scoped>
.add-card {
  background: white;
  padding: 15px;
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
  margin-bottom: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.row-main,
.row-secondary {
  display: flex;
  gap: 10px;
}

.input-field {
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 1rem;
}

/* Flexibilidade dos inputs */
.name-input {
  flex: 2;
} /* O nome ocupa mais espaço */
.qty-input {
  flex: 1;
} /* A qtd ocupa menos */
.observation-input {
  flex: 1;
}

.btn-add {
  padding: 0 20px;
  background-color: #42b883;
  color: white;
  border: none;
  border-radius: 6px;
  font-weight: bold;
  cursor: pointer;
}

/* Ajuste para telas muito pequenas */
@media (max-width: 350px) {
  .row-main,
  .row-secondary {
    flex-direction: column;
  }
  .btn-add {
    padding: 12px;
  }
}
</style>
