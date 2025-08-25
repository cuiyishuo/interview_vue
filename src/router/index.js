// 文件级注释：路由配置文件
import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    component: () => import('@/components/HelloWorld.vue')
  }
]

export default createRouter({
  history: createWebHistory(),
  routes
})