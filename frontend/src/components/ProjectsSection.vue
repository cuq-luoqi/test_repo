<template>
  <div class="divider"></div>
  <section id="projects">
    <div ref="headerRef" class="reveal-block">
      <p class="section-label">Selected Works</p>
      <h2 class="section-title">精选项目</h2>
    </div>
    <div class="projects-grid" ref="gridRef">
      <div
        class="project-card"
        v-for="(project, index) in store.projects"
        :key="project.name"
        :class="`theme-${index % 4}`"
      >
        <div class="project-bg"></div>
        <div class="project-overlay">
          <span class="project-year">{{ project.year }}</span>
          <h3 class="project-name">{{ project.name }}</h3>
          <p class="project-brief">{{ project.brief }}</p>
        </div>
        <div class="project-link-arrow">&#8599;</div>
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
  store.fetchProjects()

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

.projects-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
  opacity: 0;
  transform: translateY(30px);
  transition: opacity 0.8s ease 0.2s, transform 0.8s ease 0.2s;
}
.projects-grid.visible {
  opacity: 1;
  transform: translateY(0);
}

.project-card {
  position: relative;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  border: 1px solid var(--border);
  cursor: pointer;
}

.project-bg {
  position: absolute;
  inset: 0;
  transition: transform 0.6s ease;
}

.project-card:hover .project-bg {
  transform: scale(1.05);
}

.theme-0 .project-bg { background: linear-gradient(135deg, #1a1520, #0d1926, #0b0f15); }
.theme-1 .project-bg { background: linear-gradient(135deg, #1a140d, #15120b, #0b0b0f); }
.theme-2 .project-bg { background: linear-gradient(135deg, #0d1a14, #0b1510, #0b0f0b); }
.theme-3 .project-bg { background: linear-gradient(135deg, #1a0d1a, #150b15, #0f0b0f); }

.project-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(11,11,15,0.95), rgba(11,11,15,0.3) 50%, transparent);
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 32px;
  transition: background 0.4s ease;
}

.project-card:hover .project-overlay {
  background: linear-gradient(to top, rgba(11,11,15,0.98), rgba(11,11,15,0.6) 60%, rgba(11,11,15,0.4));
}

.project-year {
  font-size: 11px;
  color: var(--accent);
  letter-spacing: 0.2em;
  text-transform: uppercase;
  margin-bottom: 8px;
}

.project-name {
  font-family: var(--font-display);
  font-size: 24px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 8px;
}

.project-brief {
  font-size: 13px;
  color: var(--text-muted);
  max-width: 360px;
  opacity: 0;
  transform: translateY(8px);
  transition: all 0.4s ease;
}

.project-card:hover .project-brief {
  opacity: 1;
  transform: translateY(0);
}

.project-link-arrow {
  position: absolute;
  top: 24px;
  right: 24px;
  width: 36px;
  height: 36px;
  border: 1px solid var(--border);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--text-muted);
  font-size: 14px;
  transition: all 0.3s ease;
}

.project-card:hover .project-link-arrow {
  border-color: var(--accent);
  color: var(--accent);
  transform: translate(4px, -4px);
}

@media (max-width: 768px) {
  .projects-grid {
    grid-template-columns: 1fr;
  }
}
</style>