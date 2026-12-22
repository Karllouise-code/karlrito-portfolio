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
  min-height: var(--topbar-h);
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
  flex: 0 0 auto;
}
.brand-mark {
  color: var(--rust);
}

nav {
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: 4px;
  min-width: 0;
  overflow-x: auto;
  overflow-y: hidden;
  scrollbar-width: none;
  -webkit-overflow-scrolling: touch;
}
nav::-webkit-scrollbar {
  display: none;
}
nav a {
  text-decoration: none;
  color: var(--taupe);
  padding: 5px 9px;
  white-space: nowrap;
  flex: 0 0 auto;
  transition: color 0.2s ease;
}
nav a:hover,
nav a.router-link-active {
  color: var(--rust);
}

@media (max-width: 760px) {
  .pagebar {
    gap: 12px;
    padding: 0 14px;
  }
  nav {
    gap: 2px;
  }
  nav a {
    padding: 5px 7px;
    font-size: 9px;
  }
}

@media (max-width: 520px) {
  .pagebar {
    flex-wrap: wrap;
    align-content: center;
    height: auto;
    padding: 10px 14px;
    gap: 8px 12px;
  }
  .brand {
    font-size: 10px;
  }
  nav {
    width: 100%;
    margin-left: 0;
    padding-bottom: 2px;
  }
}
</style>
