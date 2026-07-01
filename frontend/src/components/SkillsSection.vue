<template>
  <div class="divider"></div>
  <section id="skills">
    <div ref="headerRef" class="reveal-block">
      <p class="section-label">Expertise</p>
      <h2 class="section-title">技能与专长</h2>
    </div>
    <div class="skills-grid" ref="gridRef">
      <div
        class="skill-card"
        v-for="skill in store.skills"
        :key="skill.name"
      >
        <span class="skill-icon">{{ skill.icon }}</span>
        <h3 class="skill-name">{{ skill.name }}</h3>
        <p class="skill-desc">{{ skill.desc }}</p>
        <div class="skill-tags">
          <span class="skill-tag" v-for="tag in skill.tags" :key="tag">{{ tag }}</span>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { usePortfolioStore } from '../stores/portfolio'

const store = usePortfolioStore()
const headerRef = ref(null)
const gridRef = ref(null)

onMounted(() => {
  const observer = new IntersectionObserver(
    (entries) => entries.forEach(e => {
      if (e.isIntersecting) e.target.classList.add('visible')
    }),
    { threshold: 0.1 }
  )
  if (headerRef.value) observer.observe(headerRef.value)
  if (gridRef.value) observer.observe(gridRef.value)
})
</script>

<style scoped>
.reveal-block {
  opacity: 0;
  transform: translateY(30px);
  transition: opacity 0.8s ease, transform 0.8s ease;
}
.reveal-block.visible {
  opacity: 1;
  transform: translateY(0);
}

.skills-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2px;
  opacity: 0;
  transform: translateY(30px);
  transition: opacity 0.8s ease 0.2s, transform 0.8s ease 0.2s;
}
.skills-grid.visible {
  opacity: 1;
  transform: translateY(0);
}

.skill-card {
  background: var(--bg-surface);
  padding: 40px 32px;
  border: 1px solid var(--border);
  position: relative;
  overflow: hidden;
  transition: all 0.4s ease;
}

.skill-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 2px;
  background: var(--accent);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.4s ease;
}

.skill-card:hover {
  background: var(--bg-elevated);
}

.skill-card:hover::before {
  transform: scaleX(1);
}

.skill-icon {
  font-size: 28px;
  margin-bottom: 20px;
  display: block;
  opacity: 0.7;
}

.skill-name {
  font-family: var(--font-display);
  font-size: 20px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 12px;
}

.skill-desc {
  font-size: 13px;
  color: var(--text-muted);
  line-height: 1.8;
}

.skill-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 20px;
}

.skill-tag {
  font-size: 11px;
  color: var(--accent);
  padding: 4px 12px;
  border: 1px solid rgba(212, 168, 83, 0.2);
  letter-spacing: 0.05em;
}
</style>