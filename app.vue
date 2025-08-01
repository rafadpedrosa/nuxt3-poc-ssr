<template>
  <div class="container">
    <header>
      <nav>
        <nuxt-link to="/" class="nav-link">Home</nuxt-link>
        <div class="dropdown" ref="dropdownRef">
          <button @click="toggleDropdown" class="nav-link dropdown-toggle">
            SSR Examples
          </button>
          <div v-if="isDropdownOpen" class="dropdown-menu">
            <nuxt-link to="/ssr-broken-api-error" class="dropdown-item">Broken (API Error)</nuxt-link>
            <nuxt-link to="/ssr-broken-client-side" class="dropdown-item">Broken (Client)</nuxt-link>
            <nuxt-link to="/ssr-working-use-async-data" class="dropdown-item">with <code>useAsyncData</code> (Not blocking)</nuxt-link>
            <nuxt-link to="/ssr-working-use-async-data-composable" class="dropdown-item">with Composables  (Blocking - lazy false)</nuxt-link>
            <nuxt-link to="/ssr-working-use-fetch" class="dropdown-item">with <code>useFetch</code>  (Blocking)</nuxt-link>
          </div>
        </div>
      </nav>
    </header>
    <main>
      <NuxtPage />
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';

const isDropdownOpen = ref(false);
const dropdownRef = ref(null);

const toggleDropdown = () => {
  isDropdownOpen.value = !isDropdownOpen.value;
};

const closeDropdown = (event) => {
  if (dropdownRef.value && !dropdownRef.value.contains(event.target)) {
    isDropdownOpen.value = false;
  }
};

onMounted(() => {
  document.addEventListener('click', closeDropdown);
});

onUnmounted(() => {
  document.removeEventListener('click', closeDropdown);
});
</script>

<style>
body {
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  margin: 0;
  background-color: #f9f9f9;
  color: #333;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
}

header {
  background-color: #fff;
  border-bottom: 1px solid #e0e0e0;
  padding: 1rem 0;
  margin-bottom: 2rem;
  box-shadow: 0 2px 4px rgba(0,0,0,0.05);
}

nav {
  display: flex;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
}

.nav-link {
  color: #555;
  text-decoration: none;
  padding: 0.75rem 1.25rem;
  border-radius: 8px;
  transition: background-color 0.2s ease, color 0.2s ease;
  font-weight: 500;
  border: 1px solid transparent;
  background: none;
  cursor: pointer;
  font-size: 1rem;
}

.nav-link:hover {
  background-color: #f0f0f0;
  color: #000;
}

.nav-link.router-link-exact-active {
  color: #007bff;
  background-color: #e7f3ff;
  border-color: #007bff;
}

.dropdown {
  position: relative;
}

.dropdown-toggle::after {
  content: ' ▼';
  font-size: 0.7em;
  margin-left: 0.5rem;
}

.dropdown-menu {
  position: absolute;
  top: 100%;
  left: 0;
  background-color: #fff;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  box-shadow: 0 4px 8px rgba(0,0,0,0.1);
  margin-top: 0.5rem;
  padding: 0.5rem 0;
  z-index: 100;
  min-width: 350px;
}

.dropdown-item {
  display: block;
  padding: 0.75rem 1.25rem;
  color: #333;
  text-decoration: none;
  transition: background-color 0.2s ease;
}

.dropdown-item:hover {
  background-color: #f0f0f0;
}

.dropdown-item.router-link-exact-active {
  color: #007bff;
  font-weight: bold;
}

main {
  padding: 1rem;
  background-color: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.05);
}

.back-link-title {
  text-decoration: none;
  color: #333;
  margin-right: 1rem;
}
</style>
