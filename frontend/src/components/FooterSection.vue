<template>
  <footer class="site-footer">
    <span>&copy; {{ year }} {{ store.profile.name }}. All rights reserved.</span>
    <span>用热爱构建每一个像素</span>
  </footer>
</template>

<script setup>
import { usePortfolioStore } from '../stores/portfolio'

const store = usePortfolioStore()
const year = new Date().getFullYear()
</script>

<style scoped>
.site-footer {
  padding: 40px 48px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-top: 1px solid var(--border);
  font-size: 12px;
  color: var(--text-muted);
}

@media (max-width: 768px) {
  .site-footer {
    padding: 24px;
    flex-direction: column;
    gap: 12px;
    text-align: center;
  }
}
</style>