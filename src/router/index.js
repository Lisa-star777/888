import { createRouter, createWebHistory } from 'vue-router'
import Products from '../views/Products.vue'

const routes = [
  {
    path: '/',
    name: 'Products',
    component: Products
  },
  {
    path: '/products',
    name: 'ProductsWithQuery',
    component: Products
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router