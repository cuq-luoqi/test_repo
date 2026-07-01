<template>
  <div class="divider"></div>
  <section id="about">
    <div class="about" ref="sectionRef">
      <div class="about-left">
        <div class="about-image-wrapper">
          <div class="about-image-placeholder">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" width="80" height="80" style="opacity:0.15">
              <circle cx="12" cy="8" r="4"/>
              <path d="M4 20c0-4 4-7 8-7s8 3 8 7"/>
            </svg>
          </div>
        </div>
        <div class="frame-accent"></div>
      </div>
      <div class="about-right">
        <p class="section-label">About Me</p>
        <h2 class="section-title">关于我</h2>
        <p class="about-text" v-html="store.about.text1"></p>
        <p class="about-text" v-html="store.about.text2"></p>
        <div class="about-stats">
          <div class="stat" v-for="stat in store.about.stats" :key="stat.label">
            <div class="stat-number">{{ stat.number }}</div>
            <div class="stat-label">{{ stat.label }}</div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { usePortfolioStore } from '../stores/portfolio'

const store = usePortfolioStore()
const sectionRef = ref(null)

onMounted(() => {
  if (sectionRef.value) {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => {
        if (e.isIntersecting) e.target.classList.add('visible')
      }),
      { threshold: 0.15 }
    )
    observer.observe(sectionRef.value)
  }
})
</script>

<style scoped>
.about {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 80px;
  align-items: start;
  opacity: 0;
  transform: translateY(30px);
  transition: opacity 0.8s ease, transform 0.8s ease;
}

.about.visible {
  opacity: 1;
  transform: translateY(0);
}

.about-left {
  position: relative;
}

.about-image-wrapper {
  position: relative;
  aspect-ratio: 3 / 4;
  overflow: hidden;
  border: 1px solid var(--border);
}

.about-image-wrapper::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, var(--accent-dim), transparent 60%);
  z-index: 1;
}

.about-image-placeholder {
  width: 100%;
  height: 100%;
  background: linear-gradient(160deg, var(--bg-elevated) 0%, var(--bg-surface) 50%, var(--bg) 100%);
  display: flex;
  align-items: center;
  justify-content: center;
}

.frame-accent {
  position: absolute;
  top: -12px;
  right: -12px;
  width: 60%;
  height: 60%;
  border: 1px solid var(--accent);
  opacity: 0.2;
  pointer-events: none;
}

.about-right {
  padding-top: 40px;
}

.about-text {
  font-size: 15px;
  color: var(--text-body);
  line-height: 2;
  margin-bottom: 32px;
}

.about-text :deep(strong) {
  color: var(--text-primary);
  font-weight: 400;
}

.about-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  margin-top: 48px;
  padding-top: 32px;
  border-top: 1px solid var(--border);
}

.stat-number {
  font-family: var(--font-display);
  font-size: 36px;
  font-weight: 300;
  color: var(--accent);
  line-height: 1;
  margin-bottom: 8px;
}

.stat-label {
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.15em;
  color: var(--text-muted);
}

@media (max-width: 768px) {
  .about {
    grid-template-columns: 1fr;
    gap: 40px;
  }
}
</style>