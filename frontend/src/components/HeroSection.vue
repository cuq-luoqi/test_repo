<template>
  <section class="hero">
    <div class="hero-bg-line" v-for="i in 3" :key="i"></div>
    <div class="hero-glow"></div>

    <p class="hero-eyebrow">{{ store.profile.eyebrow }}</p>
    <h1 class="hero-name">
      {{ store.profile.name.split(' ')[0] }}<br />
      <em>{{ store.profile.name.split(' ').slice(1).join(' ') || store.profile.name }}</em>
    </h1>
    <p class="hero-title">
      <span>{{ store.profile.title }}</span> — {{ store.profile.description }}
    </p>

    <div class="hero-scroll-hint">
      <span class="line"></span>
      <span>Scroll</span>
    </div>
  </section>
</template>

<script setup>
import { usePortfolioStore } from '../stores/portfolio'
const store = usePortfolioStore()
</script>

<style scoped>
.hero {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 0 48px 80px;
  position: relative;
  overflow: hidden;
}

.hero-bg-line {
  position: absolute;
  top: 0;
  width: 1px;
  height: 100%;
  background: linear-gradient(to bottom, transparent, var(--border) 20%, var(--border) 80%, transparent);
}

.hero-bg-line:nth-child(1) { right: 15%; }
.hero-bg-line:nth-child(2) { right: 35%; }
.hero-bg-line:nth-child(3) { right: 55%; }

.hero-glow {
  position: absolute;
  top: 20%;
  right: 10%;
  width: 500px;
  height: 500px;
  background: radial-gradient(circle, rgba(212, 168, 83, 0.06) 0%, transparent 70%);
  pointer-events: none;
}

.hero-eyebrow {
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 0.3em;
  color: var(--accent);
  margin-bottom: 24px;
  opacity: 0;
  animation: fadeUp 0.8s ease 0.3s forwards;
}

.hero-name {
  font-family: var(--font-display);
  font-size: clamp(56px, 10vw, 140px);
  font-weight: 300;
  color: var(--text-primary);
  line-height: 0.95;
  letter-spacing: -0.02em;
  margin-bottom: 32px;
  opacity: 0;
  animation: fadeUp 0.8s ease 0.5s forwards;
}

.hero-name em {
  font-style: italic;
  color: var(--accent);
}

.hero-title {
  font-size: 14px;
  color: var(--text-muted);
  letter-spacing: 0.05em;
  max-width: 480px;
  opacity: 0;
  animation: fadeUp 0.8s ease 0.7s forwards;
}

.hero-title span {
  color: var(--text-body);
}

.hero-scroll-hint {
  position: absolute;
  bottom: 32px;
  left: 48px;
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.2em;
  color: var(--text-muted);
  opacity: 0;
  animation: fadeUp 0.8s ease 1s forwards;
}

.hero-scroll-hint .line {
  width: 40px;
  height: 1px;
  background: var(--accent);
  animation: scrollPulse 2s ease infinite;
}

@media (max-width: 768px) {
  .hero {
    padding: 0 24px 60px;
  }
  .hero-scroll-hint {
    left: 24px;
  }
}
</style>