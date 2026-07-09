<template>
  <div class="divider"></div>
  <section id="contact">
    <div class="contact-wrapper" ref="sectionRef">
      <p class="section-label">Get in Touch</p>
      <h2 class="section-title">联系我</h2>
      <p class="contact-text">
        如果你对我感兴趣、对我做的项目想法、有工作机会，或者只是想打个招呼，欢迎随时联系我。我通常会在 24 小时内回复。
      </p>

      <!-- Contact Form -->
      <form class="contact-form" @submit.prevent="handleSubmit">
        <div class="form-row">
          <input
            v-model="form.name"
            type="text"
            placeholder="你的名字"
            required
            class="form-input"
          />
          <input
            v-model="form.email"
            type="email"
            placeholder="你的邮箱"
            required
            class="form-input"
          />
        </div>
        <textarea
          v-model="form.message"
          placeholder="想说些什么..."
          required
          rows="5"
          class="form-input form-textarea"
        ></textarea>
        <div class="form-actions">
          <button type="submit" class="submit-btn" :disabled="submitting">
            {{ submitting ? '发送中...' : '发送消息' }}
          </button>
          <span v-if="submitResult" :class="['form-result', submitResult.type]">
            {{ submitResult.message }}
          </span>
        </div>
      </form>

      <!-- Contact Links -->
      <div class="contact-links">
        <a :href="`mailto:${store.contactInfo.email}`" class="contact-btn">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="16" height="16">
            <rect x="2" y="4" width="20" height="16" rx="2"/>
            <path d="M22 4L12 13 2 4"/>
          </svg>
          {{ store.contactInfo.email }}
        </a>
        <a :href="store.contactInfo.github" target="_blank" class="contact-btn">
          <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.2 11.39.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5 1 .11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 016.02 0c2.28-1.55 3.28-1.23 3.28-1.23.66 1.66.25 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.82.58A12.01 12.01 0 0024 12c0-6.63-5.37-12-12-12z"/>
          </svg>
          GitHub
        </a>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { usePortfolioStore } from '../stores/portfolio'

const store = usePortfolioStore()
const sectionRef = ref(null)

const form = ref({ name: '', email: '', message: '' })
const submitting = ref(false)
const submitResult = ref(null)

async function handleSubmit() {
  submitting.value = true
  submitResult.value = null
  try {
    await store.submitContact(form.value)
    submitResult.value = { type: 'success', message: '消息已发送，感谢你的联系！' }
    form.value = { name: '', email: '', message: '' }
  } catch {
    submitResult.value = { type: 'error', message: '发送失败，请稍后再试。' }
  } finally {
    submitting.value = false
  }
}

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
.contact-wrapper {
  max-width: 640px;
  opacity: 0;
  transform: translateY(30px);
  transition: opacity 0.8s ease, transform 0.8s ease;
}
.contact-wrapper.visible {
  opacity: 1;
  transform: translateY(0);
}

.contact-text {
  font-size: 15px;
  color: var(--text-body);
  line-height: 2;
  margin-bottom: 48px;
}

/* Form */
.contact-form {
  margin-bottom: 48px;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  margin-bottom: 16px;
}

.form-input {
  width: 100%;
  padding: 14px 20px;
  background: var(--bg-surface);
  border: 1px solid var(--border);
  color: var(--text-primary);
  font-family: var(--font-mono);
  font-size: 14px;
  outline: none;
  transition: border-color 0.3s ease;
  resize: vertical;
}

.form-input::placeholder {
  color: var(--text-muted);
}

.form-input:focus {
  border-color: var(--accent);
}

.form-textarea {
  margin-bottom: 16px;
}

.form-actions {
  display: flex;
  align-items: center;
  gap: 20px;
}

.submit-btn {
  padding: 14px 32px;
  background: transparent;
  border: 1px solid var(--accent);
  color: var(--accent);
  font-family: var(--font-mono);
  font-size: 13px;
  letter-spacing: 0.1em;
  cursor: pointer;
  transition: all 0.3s ease;
}

.submit-btn:hover {
  background: var(--accent-dim);
}

.submit-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.form-result {
  font-size: 13px;
}
.form-result.success { color: var(--accent); }
.form-result.error   { color: #c0392b; }

/* Links */
.contact-links {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}

.contact-btn {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  padding: 14px 28px;
  border: 1px solid var(--border);
  color: var(--text-body);
  font-size: 13px;
  letter-spacing: 0.05em;
  transition: all 0.3s ease;
}

.contact-btn:hover {
  border-color: var(--accent);
  color: var(--accent);
  background: var(--accent-dim);
  letter-spacing: 0.1em;
}

@media (max-width: 768px) {
  .form-row {
    grid-template-columns: 1fr;
  }
}
</style>