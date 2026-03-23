// 路由配置文件
// 功能：定义应用的路由路径和组件映射

import { createRouter, createWebHistory } from 'vue-router'
// 导入页面组件
import Home from '../views/Home.vue'       // 首页
import Projects from '../views/Projects.vue' // 作品集页面
import About from '../views/About.vue'     // 关于我页面
import Contact from '../views/Contact.vue'   // 联系页面
import ProjectGallery from '@/components/ProjectGallery.vue'// 数据分析作品集展示

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: Home
    },
    {
      path: '/projects',
      name: 'projects',
      component: ProjectGallery
    },
    {
      path: '/about',
      name: 'about',
      component: About
    },
    {
      path: '/contact',
      name: 'contact',
      component: Contact
    }
  ]
})

export default router
