<!--
  Home.vue - 首页组件
  功能：展示个人信息和快速导航
  设计风格：科技感、未来风
-->
<template>
  <div class="home">
    <!-- Hero Section - 主要展示区域 -->
    <section class="hero">
      <div class="hero-content">
        <h1 class="hero-title">
          <span class="highlight">John Doe</span>
        </h1>
        <p class="hero-subtitle">数据分析师 | 创造者</p>
        <p class="hero-tagline">Excel自动化、Excel数据可视化</p>
        <!-- 快速导航按钮 -->
        <div class="hero-buttons">
          <router-link to="/projects" class="btn btn-primary">作品</router-link>
          <router-link to="/about" class="btn btn-secondary">关于</router-link>
          <router-link to="/contact" class="btn btn-secondary">联系</router-link>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
// 脚本部分 - 目前无逻辑，仅使用模板
</script>

<style scoped>
.home {
  min-height: 100vh;
  background: #0f0f1b;
  color: #ffffff;
  overflow: hidden;
}

.hero {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  position: relative;
  background: linear-gradient(135deg, #0f0f1b 0%, #1a1a2e 50%, #16213e 100%);
}

.hero::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: radial-gradient(circle at 50% 50%, rgba(0, 243, 255, 0.1) 0%, transparent 70%);
  z-index: 1;
}

.hero-content {
  text-align: center;
  z-index: 2;
  max-width: 800px;
  padding: 0 20px;
}

.hero-title {
  font-size: 4rem;
  font-weight: 700;
  margin-bottom: 1rem;
  font-family: 'Orbitron', sans-serif;
  text-shadow: 0 0 20px rgba(0, 243, 255, 0.5);
}

.highlight {
  color: #00f3ff;
  position: relative;
}

.highlight::after {
  content: '';
  position: absolute;
  bottom: -5px;
  left: 0;
  width: 100%;
  height: 2px;
  background: linear-gradient(90deg, #00f3ff, #b967ff);
  animation: glow 2s ease-in-out infinite alternate;
}

.hero-subtitle {
  font-size: 1.5rem;
  margin-bottom: 1rem;
  color: #b0b0b0;
  font-family: 'Inter', sans-serif;
}

.hero-tagline {
  font-size: 1.2rem;
  margin-bottom: 2.5rem;
  color: #8a8a8a;
  font-family: 'Inter', sans-serif;
}

.hero-buttons {
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
}

.btn {
  padding: 12px 24px;
  border-radius: 4px;
  text-decoration: none;
  font-weight: 600;
  transition: all 0.3s ease;
  border: 1px solid transparent;
  font-family: 'Inter', sans-serif;
  position: relative;
  overflow: hidden;
}

.btn-primary {
  background: linear-gradient(90deg, #00f3ff, #b967ff);
  color: #0f0f1b;
}

.btn-secondary {
  background: transparent;
  color: #ffffff;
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

@keyframes glow {
  from {
    opacity: 0.7;
    transform: scaleX(0.9);
  }
  to {
    opacity: 1;
    transform: scaleX(1);
  }
}

@media (max-width: 768px) {
  .hero-title {
    font-size: 2.5rem;
  }
  
  .hero-subtitle {
    font-size: 1.2rem;
  }
  
  .hero-tagline {
    font-size: 1rem;
  }
  
  .hero-buttons {
    flex-direction: column;
    align-items: center;
  }
  
  .btn {
    width: 200px;
  }
}
</style>