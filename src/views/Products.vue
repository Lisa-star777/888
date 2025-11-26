<template>
  <div class="container">
    <h1>Список товаров</h1>
    
    <!-- Фильтр поиска -->
    <div class="filters">
      <input
        v-model="searchQuery"
        type="text"
        placeholder="Поиск по названию..."
        class="search-input"
        @input="handleSearch"
      >
    </div>

    <!-- Список товаров -->
    <div class="products-grid">
      <div
        v-for="product in displayedProducts"
        :key="product.id"
        class="product-card"
      >
        <h3>{{ product.title }}</h3>
        <p class="price">{{ product.price }} ₽</p>
      </div>
    </div>

    <!-- Пагинация -->
    <div class="pagination">
      <button
        :disabled="currentPage === 1"
        @click="goToPage(currentPage - 1)"
        class="pagination-btn"
      >
        Назад
      </button>

      <button
        v-for="page in pages"
        :key="page"
        @click="goToPage(page)"
        :class="['pagination-btn', { active: currentPage === page }]"
      >
        {{ page }}
      </button>

      <button
        :disabled="currentPage === totalPages"
        @click="goToPage(currentPage + 1)"
        class="pagination-btn"
      >
        Вперёд
      </button>
    </div>

    <!-- Информация о пагинации -->
    <div class="pagination-info">
      Страница {{ currentPage }} из {{ totalPages }} | 
      Показано {{ displayedProducts.length }} из {{ totalProducts }} товаров
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

// Реактивные данные
const allProducts = ref([])
const searchQuery = ref('')

// Генерация товаров (типо сервер)
function generateAllProducts() {
  const items = []
  for (let i = 1; i <= 150; i++) {
    items.push({
      id: i,
      title: `Товар ${i}`,
      price: 50 + i * 10,
    })
  }
  allProducts.value = items
}

// Получение текущей страницы из URL
const currentPage = computed(() => {
  return parseInt(route.query.page) || 1
})

// Получение поискового запроса из URL
const searchFromQuery = computed(() => {
  return route.query.search || ''
})

// Отфильтрованные товары
const filteredProducts = computed(() => {
  if (!searchFromQuery.value) {
    return allProducts.value
  }
  
  return allProducts.value.filter(product =>
    product.title.toLowerCase().includes(searchFromQuery.value.toLowerCase())
  )
})

// Пагинация
const itemsPerPage = 10
const totalProducts = computed(() => filteredProducts.value.length)
const totalPages = computed(() => Math.ceil(totalProducts.value / itemsPerPage))

// Товары для текущей страницы
const displayedProducts = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage
  const end = start + itemsPerPage
  return filteredProducts.value.slice(start, end)
})

// Страницы для пагинации
const pages = computed(() => {
  const pagesArray = []
  const maxVisiblePages = 5
  
  let startPage = Math.max(1, currentPage.value - Math.floor(maxVisiblePages / 2))
  let endPage = Math.min(totalPages.value, startPage + maxVisiblePages - 1)
  
  if (endPage - startPage + 1 < maxVisiblePages) {
    startPage = Math.max(1, endPage - maxVisiblePages + 1)
  }
  
  for (let i = startPage; i <= endPage; i++) {
    pagesArray.push(i)
  }
  
  return pagesArray
})

// Переход на страницу
function goToPage(page) {
  if (page < 1 || page > totalPages.value) return
  
  const query = { ...route.query, page }
  if (!searchFromQuery.value) {
    delete query.search
  }
  
  router.push({ query })
}

// Обработка поиска
function handleSearch() {
  const query = { ...route.query, search: searchQuery.value, page: 1 }
  
  if (!searchQuery.value) {
    delete query.search
  }
  
  router.push({ query })
}

// Синхронизация searchQuery с URL
watch(searchFromQuery, (newSearch) => {
  searchQuery.value = newSearch
})

// Инициализация
onMounted(() => {
  generateAllProducts()
  searchQuery.value = searchFromQuery.value
})
</script>

<style scoped>
.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 20px;
  margin: 20px 0;
}

.product-card {
  border: 1px solid #ddd;
  padding: 15px;
  border-radius: 8px;
  background: #f9f9f9;
}

.product-card h3 {
  margin-bottom: 10px;
  color: #333;
}

.price {
  font-weight: bold;
  color: #880f9d;
}

.filters {
  margin: 20px 0;
}

.search-input {
  padding: 10px;
  width: 300px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 16px;
}

.pagination {
  display: flex;
  justify-content: center;
  gap: 5px;
  margin: 30px 0;
}

.pagination-btn {
  padding: 8px 12px;
  border: 1px solid #ddd;
  background: white;
  cursor: pointer;
  border-radius: 4px;
}

.pagination-btn:hover:not(:disabled) {
  background: #f0f0f0;
}

.pagination-btn.active {
  background: #a550cd;
  color: white;
  border-color: #5f1883;
}

.pagination-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.pagination-info {
  text-align: center;
  color: #000000;
  margin-top: 10px;
}
</style>