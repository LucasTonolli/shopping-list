<script setup lang="ts">
import type { ShoppingItem } from '@/types'

defineProps<{
  item: ShoppingItem
}>()

const emit = defineEmits<{
  (e: 'remove', id: string): void
  (e: 'toggle', id: string): void
}>()
</script>

<template>
  <li class="item-card" :class="{ 'is-checked': item.checked }">
    <label class="item-content-wrapper">
      <div class="checkbox-area">
        <input type="checkbox" :checked="item.checked" @change="emit('toggle', item.id)" />
      </div>

      <div class="info-area">
        <div class="header-line">
          <div class="flex gap-2 align-center">
            <span class="item-name">
              {{ item.name }}
            </span>
            <span v-if="item.quantity" class="badge-qty">
              {{ item.quantity }}
            </span>
            <p v-if="item.observation" class="item-observation">
              {{ item.observation }}
            </p>
          </div>

          <buton @click="emit('remove', item.id)" class="btn-remove">
            <i class="ri-delete-bin-6-line"></i>
          </buton>
        </div>
      </div>
    </label>
  </li>
</template>

<style scoped>
.item-card {
  display: flex;
  align-items: center; /* Alinha ao topo caso tenha muitas obs */
  justify-content: space-between;
  background: white;
  padding: 12px;
  margin-bottom: 8px;
  border-radius: 8px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
}

.item-card.is-checked {
  opacity: 0.6;
}

.item-card.is-checked .item-name {
  text-decoration: line-through;
}

.item-content-wrapper {
  display: flex;
  gap: 12px;
  flex: 1;
  cursor: pointer;
  align-items: flex-start;
}

.checkbox-area {
  padding-top: 2px;
}
input[type='checkbox'] {
  width: 20px;
  height: 20px;
  accent-color: #42b883;
  cursor: pointer;
}

.info-area {
  display: flex;
  flex-direction: column;
  gap: 2px;
  flex: 1;
}

.header-line {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  justify-content: space-between;
}

.item-name {
  font-weight: 500;
  font-size: 1rem;
}

.item-observation {
  background-color: #eef2f5;
  color: #555;
  font-size: 0.8rem;
  padding: 2px 8px;
  border-radius: 4px;
  font-style: italic;
}

.btn-remove {
  background: transparent;
  border: none;
  color: #ff4d4d;
  font-size: 1.2rem;
  padding: 0 0 0 10px;
  line-height: 1;
  cursor: pointer;
}
</style>
