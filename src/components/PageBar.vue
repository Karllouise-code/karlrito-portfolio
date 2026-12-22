<template>
  <div class="pagebar">
    <RouterLink to="/" class="brand mono"><span class="brand-mark">✳</span> Karl Louise Rito</RouterLink>
    <nav class="mono" aria-label="Site">
      <RouterLink to="/">Work</RouterLink>
      <RouterLink to="/blog">Writing</RouterLink>
      <RouterLink to="/all-projects">Projects</RouterLink>
      <RouterLink to="/all-skills">Skills</RouterLink>
      <RouterLink to="/resume">Résumé</RouterLink>
      <RouterLink to="/admin">Admin</RouterLink>
    </nav>
  </div>
</template>

<script setup>
</script>

<style scoped>
.pagebar {
  position: sticky;
  top: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  gap: 20px;
  height: var(--topbar-h);
  padding: 0 clamp(16px, 3vw, 40px);
  border-bottom: 1px solid var(--hairline);
  background: rgba(242, 239, 231, 0.9);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
}

.brand {
  text-decoration: none;
  color: var(--ink);
  white-space: nowrap;
}
.brand-mark {
  color: var(--rust);
}

nav {
  margin-left: auto;
  display: flex;
  gap: 4px;
  overflow-x: auto;
  scrollbar-width: none;
}
nav::-webkit-scrollbar {
  display: none;
}
nav a {
  text-decoration: none;
  color: var(--taupe);
  padding: 5px 9px;
  white-space: nowrap;
  transition: color 0.2s ease;
}
nav a:hover,
nav a.router-link-active {
  color: var(--rust);
}
</style>
