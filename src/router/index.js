import { createRouter, createWebHistory } from 'vue-router'
import AppList from '@/views/AppList.vue'
import AppDetail from '@/views/AppDetail.vue'

export default createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: AppList },
    { path: '/:appName', component: AppDetail, props: true }
  ]
})