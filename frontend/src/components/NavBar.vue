<template>
  <nav class="navbar">
    <router-link to="/" class="nav-logo">
      {{ logoText }}<span>.</span>
    </router-link>
    <ul class="nav-links">
      <li><a href="#about" @click.prevent="scrollTo('about')">关于</a></li>
      <li><a href="#skills" @click.prevent="scrollTo('skills')">技能</a></li>
      <li><a href="#projects" @click.prevent="scrollTo('projects')">项目</a></li>
      <li><a href="#contact" @click.prevent="scrollTo('contact')">联系</a></li>
    </ul>
  </nav>
</template>

<script setup>
import { usePortfolioStore } from '../stores/portfolio'

const store = usePortfolioStore()
const logoText = store.profile.name.charAt(0).toUpperCase()

function scrollTo(id) {
  const el = document.getElementById(id)
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}
</script>

<style scoped>
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  padding: 24px 48px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  backdrop-filter: blur(12px);
  background: rgba(11, 11, 15, 0.7);
  border-bottom: 1px solid var(--border);
}

.nav-logo {
  font-family: var(--font-display);
  font-size: 22px;
  font-weight: 300;
  color: var(--text-primary);
  letter-spacing: 0.08em;
}

.nav-logo span {
  color: var(--accent);
}

.nav-links {
  display: flex;
  gap: 36px;
  list-style: none;
}

.nav-links a {
  font-size: 12px;
  color: var(--text-muted);
  text-decoration: none;
  text-transform: uppercase;
  letter-spacing: 0.15em;
  transition: color 0.3s ease;
  position: relative;
}

.nav-links a::after {
  content: '';
  position: absolute;
  bottom: -4px;
  left: 0;
  width: 0;
  height: 1px;
  background: var(--accent);
  transition: width 0.3s ease;
}

.nav-links a:hover {
  color: var(--accent);
}

.nav-links a:hover::after {
  width: 100%;
}

@media (max-width: 768px) {
  .navbar {
    padding: 16px 24px;
  }
  .nav-links {
    gap: 20px;
  }
}
</style>