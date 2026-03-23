<template>
  <div class="project-gallery">
    <h3 class="gallery-title">数据分析与设计项目</h3>
    
    <!-- 数据分析作品（Jupyter Book） -->
    <div class="section">
      <h4 class="section-title">数据分析作品</h4>
      <div class="gallery-grid">
        <div v-for="project in dataAnalysisProjects" :key="project.id" class="gallery-item">
          <div class="item-content">
            <div class="item-preview">
              <div class="html-preview">
                <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                  <polyline points="7 10 12 15 17 10"></polyline>
                  <line x1="12" y1="15" x2="12" y2="3"></line>
                </svg>
                <span>Jupyter Book</span>
              </div>
            </div>
            <h5 class="item-title">{{ project.title }}</h5>
            <p class="item-description">{{ project.description }}</p>
            <div class="item-actions">
              <a :href="project.url" target="_blank" class="btn btn-primary">查看作品</a>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <!-- 设计项目截图 -->
    <div class="section">
      <h4 class="section-title">设计项目截图</h4>
      <div class="gallery-grid">
        <div v-for="project in designProjects" :key="project.id" class="gallery-item">
          <div class="item-content">
            <div class="item-preview">
              <img :src="project.url" :alt="project.title" class="screenshot" />
            </div>
            <h5 class="item-title">{{ project.title }}</h5>
            <p class="item-description">{{ project.description }}</p>
            <div class="item-actions">
              <a :href="project.url" target="_blank" class="btn btn-secondary">查看大图</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Project {
  id: number;
  title: string;
  description: string;
  url: string;
}

// 数据分析作品数据
const dataAnalysisProjects: Project[] = [
  {
    id: 1,
    title: "信用卡数据集分析",
    description: "对信用卡数据集进行深入分析，包括数据清洗、特征工程和模型构建。",
    url: "/Project_Html/Credit_Card_Dataset_1.html"
  },
  {
    id: 2,
    title: "PRSA 空气质量数据",
    description: "分析PRSA空气质量数据，探索空气质量与各种因素的关系。",
    url: "/Project_Html/PRSA_Data_1.html"
  },
  {
    id: 3,
    title: "天气与电力消耗分析",
    description: "研究天气因素对电力消耗的影响，建立预测模型。",
    url: "/Project_Html/Tianqi_power_2.html"
  },
  {
    id: 4,
    title: "PFM 训练数据分析",
    description: "分析PFM训练数据，提取关键 insights 并可视化展示。",
    url: "/Project_Html/pfm_train.html"
  }
];

// 设计项目截图数据
const designProjects: Project[] = [
  {
    id: 5,
    title: "全栈设计项目1",
    description: "完整的全栈设计项目，包含前端和后端实现。",
    url: "/Project_Html/全栈设计项目1.png"
  },
  {
    id: 6,
    title: "全栈设计项目2",
    description: "另一个全栈设计项目，展示不同的设计风格和技术实现。",
    url: "/Project_Html/全栈设计项目2.png"
  }
];
</script>

<style scoped>
.project-gallery {
  padding: 2rem 0;
}

.gallery-title {
  font-size: 2rem;
  margin-bottom: 2rem;
  color: #00f3ff;
  font-family: 'Orbitron', sans-serif;
  text-shadow: 0 0 10px rgba(0, 243, 255, 0.5);
  text-align: center;
}

.section {
  margin-bottom: 3rem;
}

.section-title {
  font-size: 1.5rem;
  margin-bottom: 1.5rem;
  color: #ffffff;
  font-family: 'Inter', sans-serif;
  border-left: 4px solid #00f3ff;
  padding-left: 1rem;
}

.gallery-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 2rem;
}

.gallery-item {
  background: rgba(26, 26, 46, 0.8);
  border-radius: 8px;
  overflow: hidden;
  transition: all 0.3s ease;
  border: 1px solid rgba(0, 243, 255, 0.2);
}

.gallery-item:hover {
  transform: translateY(-10px);
  box-shadow: 0 10px 30px rgba(0, 243, 255, 0.2);
  border-color: rgba(0, 243, 255, 0.5);
}

.item-content {
  padding: 1.5rem;
}

.item-preview {
  height: 200px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1.5rem;
  border-radius: 4px;
  overflow: hidden;
  background: rgba(0, 0, 0, 0.3);
}

.html-preview {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  color: #00f3ff;
}

.html-preview svg {
  width: 64px;
  height: 64px;
  stroke: #00f3ff;
}

.screenshot {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.gallery-item:hover .screenshot {
  transform: scale(1.05);
}

.item-title {
  font-size: 1.2rem;
  margin-bottom: 0.5rem;
  color: #ffffff;
  font-family: 'Inter', sans-serif;
}

.item-description {
  color: #b0b0b0;
  margin-bottom: 1.5rem;
  line-height: 1.6;
  font-family: 'Inter', sans-serif;
}

.item-actions {
  display: flex;
  gap: 1rem;
}

.btn {
  padding: 0.8rem 1.5rem;
  border-radius: 4px;
  text-decoration: none;
  font-weight: 600;
  transition: all 0.3s ease;
  border: 1px solid transparent;
  font-family: 'Inter', sans-serif;
  font-size: 0.9rem;
}

.btn-primary {
  background: linear-gradient(90deg, #00f3ff, #b967ff);
  color: #0f0f1b;
}

.btn-secondary {
  background: transparent;
  color: #00f3ff;
  border-color: #00f3ff;
}

.btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(0, 243, 255, 0.3);
}

.btn-primary:hover {
  box-shadow: 0 5px 20px rgba(0, 243, 255, 0.5);
}

.btn-secondary:hover {
  background: rgba(0, 243, 255, 0.1);
}

@media (max-width: 768px) {
  .gallery-grid {
    grid-template-columns: 1fr;
  }
  
  .gallery-item {
    margin: 0 auto;
    max-width: 400px;
  }
  
  .item-actions {
    flex-direction: column;
  }
  
  .btn {
    width: 100%;
    text-align: center;
  }
}
</style>