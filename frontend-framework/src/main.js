import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import 'bootstrap/dist/css/bootstrap.min.css'
import './style.css'
import App from './App.vue'
import Catalog from './Catalog.vue'
import Product from './Product.vue'
import Icon from './components/Icon.vue'
import Photo from './components/Photo.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', redirect: '/products' },
    { path: '/products', component: Catalog },
    { path: '/trash', component: Catalog, props: { trash: true } },
    { path: '/products/new', component: Product, name: 'new' },
    { path: '/products/:id', component: Product, name: 'detail' },
    { path: '/products/:id/edit', component: Product, name: 'edit' },
    { path: '/:pathMatch(.*)*', redirect: '/products' }
  ],
  scrollBehavior: (_, __, saved) => saved || { top: 0 }
})
createApp(App).component('Icon', Icon).component('Photo', Photo).use(router).mount('#app')
