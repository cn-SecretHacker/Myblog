<!--
  Projects.vue - 作品集页面组件
  功能：展示个人项目列表，支持卡片式布局
  设计风格：科技感、响应式
-->
<template>
  <div class="projects">
    <div class="container">
      <h2 class="section-title">My Projects</h2>
      <!-- 项目卡片网格布局 -->
      <div class="projects-grid">
        <!-- 项目卡片 -->
        <div v-for="project in projects" :key="project.id" class="project-card">
          <div class="project-image">
            <img :src="project.image" :alt="project.title" />
          </div>
          <div class="project-content">
            <h3 class="project-title">{{ project.title }}</h3>
            <!-- 技术栈标签 -->
            <div class="project-tags">
              <span v-for="tag in project.tags" :key="tag" class="tag">{{ tag }}</span>
            </div>
            <p class="project-description">{{ project.description }}</p>
            <!-- 项目链接 -->
            <div class="project-links">
              <a v-if="project.github" :href="project.github" target="_blank" class="link">
                GitHub
              </a>
              <a v-if="project.demo" :href="project.demo" target="_blank" class="link">
                Live Demo
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <!-- 数据分析与设计项目 -->
    <ProjectGallery />
  </div>
</template>

<script setup lang="ts">
// 导入ProjectGallery组件
import ProjectGallery from '../components/ProjectGallery.vue';

// 项目类型定义
interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  tags: string[];
  github?: string;
  demo?: string;
}

// 项目数据
const projects: Project[] = [
  {
    id: 1,
    title: "Vue 3 Admin Dashboard",
    description: "使用 Vue 3 + TypeScript 构建的现代化管理后台，包含完整的权限管理和数据可视化功能。",
    image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20admin%20dashboard%20with%20dark%20theme%20and%20neon%20accents&image_size=landscape_16_9",
    tags: ["Vue 3", "TypeScript", "Pinia", "Ant Design Vue"],
    github: "https://github.com",
    demo: "@/Project_Html/pfm_train.html"
  },
  {
    id: 2,
    title: "E-commerce Website",
    description: "响应式电子商务网站，支持产品展示、购物车和结算功能。",
    image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=e-commerce%20website%20with%20dark%20theme%20and%20neon%20blue%20accents&image_size=landscape_16_9",
    tags: ["Vue 3", "Vue Router", "Axios", "SCSS"],
    github: "https://github.com",
    demo: "#"
  },
  {
    id: 3,
    title: "Weather App",
    description: "基于 OpenWeather API 的天气应用，支持实时天气和未来预报。",
    image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=weather%20app%20interface%20with%20dark%20theme%20and%20neon%20elements&image_size=landscape_16_9",
    tags: ["Vue 3", "Axios", "Chart.js"],
    github: "https://github.com",
    demo: "#"
  },
  {
    id: 4,
    title: "Portfolio Website",
    description: "个人作品集网站，展示项目经验和技术能力。",
    image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=personal%20portfolio%20website%20with%20cyberpunk%20style&image_size=landscape_16_9",
    tags: ["Vue 3", "TypeScript", "Vue Router"],
    github: "https://github.com",
    demo: "#"
  }
];
</script>

<style scoped>
.projects {
  min-height: 100vh;
  background: #0f0f1b;
  color: #ffffff;
  padding: 60px 0;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

.section-title {
  font-size: 3rem;
  text-align: center;
  margin-bottom: 4rem;
  color: #00f3ff;
  font-family: 'Orbitron', sans-serif;
  text-shadow: 0 0 10px rgba(0, 243, 255, 0.5);
}

.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 2rem;
}

.project-card {
  background: rgba(26, 26, 46, 0.8);
  border-radius: 8px;
  overflow: hidden;
  transition: all 0.3s ease;
  border: 1px solid rgba(0, 243, 255, 0.2);
}

.project-card:hover {
  transform: translateY(-10px);
  box-shadow: 0 10px 30px rgba(0, 243, 255, 0.2);
  border-color: rgba(0, 243, 255, 0.5);
}

.project-image {
  position: relative;
  height: 200px;
  overflow: hidden;
}

.project-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.project-card:hover .project-image img {
  transform: scale(1.05);
}

.project-content {
  padding: 1.5rem;
}

.project-title {
  font-size: 1.5rem;
  margin-bottom: 1rem;
  color: #ffffff;
  font-family: 'Inter', sans-serif;
}

.project-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.tag {
  background: rgba(0, 243, 255, 0.1);
  color: #00f3ff;
  padding: 0.3rem 0.8rem;
  border-radius: 20px;
  font-size: 0.8rem;
  border: 1px solid rgba(0, 243, 255, 0.3);
}

.project-description {
  color: #b0b0b0;
  margin-bottom: 1.5rem;
  line-height: 1.6;
  font-family: 'Inter', sans-serif;
}

.project-links {
  display: flex;
  gap: 1rem;
}

.link {
  color: #00f3ff;
  text-decoration: none;
  font-weight: 600;
  transition: all 0.3s ease;
  position: relative;
  padding-bottom: 5px;
}

.link::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 0;
  height: 2px;
  background: #00f3ff;
  transition: width 0.3s ease;
}

.link:hover {
  color: #b967ff;
}

.link:hover::after {
  width: 100%;
  background: #b967ff;
}

@media (max-width: 768px) {
  .section-title {
    font-size: 2rem;
  }
  
  .projects-grid {
    grid-template-columns: 1fr;
  }
  
  .project-card {
    margin: 0 auto;
    max-width: 400px;
  }
}
</style>