import { ref, watch, onMounted } from 'vue'
import type { ShoppingItem } from '@/types'

export function useShopping() {
  const items = ref<ShoppingItem[]>([])
  const STORAGE_KEY = 'my-shopping-list'

  const addItem = (data: { name: string; quantity?: string; observation?: string }) => {
    if (!data.name.trim()) return

    items.value.push({
      id: crypto.randomUUID(),
      name: data.name.trim(),
      quantity: data.quantity?.trim(),
      checked: false,
      observation: data.observation?.trim(),
    })
  }

  const removeItem = (id: string) => {
    items.value = items.value.filter((item) => item.id !== id)
  }

  const toggleItem = (id: string) => {
    const item = items.value.find((item) => item.id === id)

    if (!item) return

    item.checked = !item.checked
  }

  const clear = () => {
    items.value = []
  }

  onMounted(() => {
    const storedItems = localStorage.getItem(STORAGE_KEY)
    if (!storedItems) return
    try {
      items.value = JSON.parse(storedItems)
    } catch (e) {
      console.error(e)
    }
  })

  watch(
    items,
    (newValue) => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newValue))
    },
    { deep: true },
  )

  return {
    items,
    addItem,
    removeItem,
    toggleItem,
    clear,
  }
}
