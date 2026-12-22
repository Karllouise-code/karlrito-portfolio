<template>
  <div class="login">
    <PageBar />
    <main class="center">
      <form class="card" @submit.prevent="handleLogin" v-reveal>
        <p class="mono lock">✳ Admin</p>
        <h1 class="title">Sign in to the <em>editor.</em></h1>
        <label class="mono" for="pw">Password</label>
        <input
          id="pw"
          v-model="password"
          type="password"
          class="input"
          placeholder="••••••••"
          autocomplete="current-password"
          autofocus
        />
        <p v-if="error" class="error mono">{{ error }}</p>
        <button type="submit" class="btn mono" :disabled="busy">{{ busy ? 'Checking…' : 'Unlock →' }}</button>
        <RouterLink to="/" class="back mono">← Back to site</RouterLink>
      </form>
    </main>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import PageBar from '@/components/PageBar.vue'

const router = useRouter()
const password = ref('')
const error = ref('')
const busy = ref(false)

const handleLogin = async () => {
  busy.value = true
  error.value = ''
  try {
    // Auth happens server-side in the Netlify function (ADMIN_PASSWORD env var)
    const res = await fetch('/.netlify/functions/auth', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password: password.value }),
    })

    const data = await res.json()

    if (data.authenticated) {
      sessionStorage.setItem('admin_auth', 'true')
      router.push('/admin')
    } else {
      error.value = 'Incorrect password. Access denied.'
      password.value = ''
    }
  } catch {
    error.value = 'Network error. Could not reach authentication server.'
    password.value = ''
  } finally {
    busy.value = false
  }
}
</script>

<style scoped>
.login {
  min-height: 100vh;
}
.center {
  min-height: calc(100vh - var(--topbar-h));
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px 16px;
}
.card {
  width: 100%;
  max-width: 400px;
  border: 1px solid var(--hairline-strong);
  background: var(--paper-2);
  padding: 36px 32px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.lock {
  color: var(--rust);
  margin: 0;
}
.title {
  font-family: var(--font-serif);
  font-weight: 400;
  font-size: 32px;
  margin: 0 0 8px;
}
.title em {
  color: var(--rust);
}
label {
  color: var(--taupe);
}
.input {
  font-family: var(--font-mono);
  font-size: 14px;
  padding: 12px 14px;
  border: 1px solid var(--hairline-strong);
  background: var(--paper);
  color: var(--ink);
  outline: none;
  transition: border-color 0.2s ease;
}
.input:focus {
  border-color: var(--rust);
}
.error {
  color: var(--rust);
  margin: 0;
}
.btn {
  background: var(--ink);
  color: var(--paper);
  border: 1px solid var(--ink);
  padding: 13px;
  margin-top: 6px;
  transition: background 0.25s ease, border-color 0.25s ease;
}
.btn:hover:not(:disabled) {
  background: var(--rust);
  border-color: var(--rust);
}
.btn:disabled {
  opacity: 0.6;
  cursor: wait;
}
.back {
  color: var(--taupe);
  text-decoration: none;
  margin-top: 8px;
  text-align: center;
}
.back:hover {
  color: var(--rust);
}
</style>
