<!--
  About.vue - 关于我页面组件
  功能：展示个人简介、技能和经历
  设计风格：科技感、响应式
-->
<template>
  <div class="about">
    <div class="container">
      <h2 class="section-title">关于我</h2>
      
      <div class="about-content">
        <!-- 个人简介部分 -->
        <div class="about-bio">
          <h3 class="bio-title">个人简介</h3>
          <p class="bio-text">
            我是一名数据分析师，专注于构建现代化、高性能的商业分析项目。
            我热爱技术，不断学习新技术和框架，致力于为用户创造良好的体验。
            我的技术栈包括 Python、Sql、SPSS 等，同时也熟悉数据库技术如 Sql Server、MySQL。
            我喜欢解决复杂的技术问题，并且善于团队协作。
          </p>
        </div>
        
        <!-- 技能展示部分 -->
        <div class="skills">
          <h3 class="skills-title">技能</h3>
          <div class="skills-grid">
            <div v-for="skill in skills" :key="skill.name" class="skill-item">
              <div class="skill-header">
                <span class="skill-name">{{ skill.name }}</span>
                <span class="skill-level">{{ skill.level }}%</span>
              </div>
              <div class="skill-bar">
                <div class="skill-progress" :style="{ width: skill.level + '%' }"></div>
              </div>
            </div>
          </div>
        </div>
        
        <!-- 经历时间轴部分 -->
        <div class="timeline">
          <h3 class="timeline-title">经历</h3>
          <div class="timeline-items">
            <div v-for="item in experiences" :key="item.id" class="timeline-item">
              <div class="timeline-date">{{ item.date }}</div>
              <div class="timeline-content">
                <h4 class="timeline-title">{{ item.title }}</h4>
                <p class="timeline-company">{{ item.company }}</p>
                <p class="timeline-description">{{ item.description }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// 技能类型定义
interface Skill {
  name: string;
  level: number;
}

// 经历类型定义
interface Experience {
  id: number;
  date: string;
  title: string;
  company: string;
  description: string;
}

// 技能数据
const skills: Skill[] = [
  { name: "Python", level: 70 },
  { name: "SQL", level: 85 },
  { name: "Excel", level: 90 },
  { name: "SPSS", level: 70 },
  { name: "HTML/CSS/JavaScript", level: 70 },
  { name: "Vue3", level: 80 },
  { name: "AI", level: 90 },
  { name: "Git", level: 85 }
];

const experiences: Experience[] = [
  {
    id: 1,
    date: "2025 07",
    title: "信用卡客户价值分群与营销策略设计（RFM模型）",
    company: "数据分析师",
    description: "• 项目背景：基于8950名信用卡用户6个月行为数据，解决银行精准营销与客户资源优化配置问题• 技术栈：Python (Pandas, Scikit-learn, Matplotlib, Seaborn)、RFM模型、K-Means聚类、轮廓系数验证"
  },
  {
    id: 2,
    date: "2025 06",
    title: "基于决策树与SMOTE的员工离职预测分析",
    company: "项目负责人",
    description: "• 项目背景：针对某企业关键人才流失率上升问题（年流失率28%），构建早期预警系统，支持HR部门精准干预• 技术栈：Python (Scikit-learn, Imbalanced-learn, Pandas)、决策树、SMOTE过采样、特征重要性分析、SHAP可解释性"
  },
  {
    id: 3,
    date: "2024 07",
    title: "游戏资讯评论发布系统（全栈开发）",
    company: "系统设计与开发",
    description: "• 项目背景：针对游戏产业快速发展（2023年中国市场规模突破3000亿元）带来的专业资讯与社区互动需求，设计并实现一个集资讯发布、内容浏览、用户互动于一体的游戏垂直平台，解决传统平台信息分散、专业性不足、互动性差等问题• 技术栈：ASP.NET Web Forms、C#、SQL Server、ADO.NET、JavaScript、KindEditor富文本编辑器、UML建模"
  }
];
</script>

<style scoped>
.about {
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

.about-content {
  display: flex;
  flex-direction: column;
  gap: 4rem;
}

.about-bio {
  background: rgba(26, 26, 46, 0.8);
  padding: 2rem;
  border-radius: 8px;
  border: 1px solid rgba(0, 243, 255, 0.2);
}

.bio-title {
  font-size: 1.8rem;
  margin-bottom: 1rem;
  color: #00f3ff;
  font-family: 'Inter', sans-serif;
}

.bio-text {
  color: #b0b0b0;
  line-height: 1.6;
  font-family: 'Inter', sans-serif;
}

.skills {
  background: rgba(26, 26, 46, 0.8);
  padding: 2rem;
  border-radius: 8px;
  border: 1px solid rgba(0, 243, 255, 0.2);
}

.skills-title {
  font-size: 1.8rem;
  margin-bottom: 1.5rem;
  color: #00f3ff;
  font-family: 'Inter', sans-serif;
}

.skills-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.5rem;
}

.skill-item {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.skill-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.skill-name {
  font-weight: 600;
  color: #ffffff;
  font-family: 'Inter', sans-serif;
}

.skill-level {
  color: #00f3ff;
  font-weight: 600;
}

.skill-bar {
  height: 8px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 4px;
  overflow: hidden;
  position: relative;
}

.skill-progress {
  height: 100%;
  background: linear-gradient(90deg, #00f3ff, #b967ff);
  border-radius: 4px;
  transition: width 1s ease-in-out;
  position: relative;
}

.skill-progress::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
  animation: shimmer 2s infinite;
}

@keyframes shimmer {
  0% {
    transform: translateX(-100%);
  }
  100% {
    transform: translateX(100%);
  }
}

.timeline {
  background: rgba(26, 26, 46, 0.8);
  padding: 2rem;
  border-radius: 8px;
  border: 1px solid rgba(0, 243, 255, 0.2);
}

.timeline-title {
  font-size: 1.8rem;
  margin-bottom: 1.5rem;
  color: #00f3ff;
  font-family: 'Inter', sans-serif;
}

.timeline-items {
  position: relative;
  padding-left: 2rem;
}

.timeline-items::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 2px;
  background: linear-gradient(to bottom, #00f3ff, #b967ff);
}

.timeline-item {
  position: relative;
  margin-bottom: 2rem;
  padding-left: 2rem;
}

.timeline-item::before {
  content: '';
  position: absolute;
  left: -9px;
  top: 5px;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: #00f3ff;
  box-shadow: 0 0 10px rgba(0, 243, 255, 0.5);
}

.timeline-date {
  color: #00f3ff;
  font-weight: 600;
  margin-bottom: 0.5rem;
  font-family: 'Inter', sans-serif;
}

.timeline-content h4 {
  color: #ffffff;
  font-size: 1.2rem;
  margin-bottom: 0.3rem;
  font-family: 'Inter', sans-serif;
}

.timeline-company {
  color: #b0b0b0;
  margin-bottom: 0.5rem;
  font-family: 'Inter', sans-serif;
}

.timeline-description {
  color: #8a8a8a;
  line-height: 1.6;
  font-family: 'Inter', sans-serif;
}

@media (max-width: 768px) {
  .section-title {
    font-size: 2rem;
  }
  
  .skills-grid {
    grid-template-columns: 1fr;
  }
  
  .about-bio,
  .skills,
  .timeline {
    padding: 1.5rem;
  }
}
</style>