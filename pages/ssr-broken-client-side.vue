<template>
  <div>
    <h1 style="text-align: center">
      <nuxt-link to="/ssr-broken-api-error" class="back-link-title">←</nuxt-link>
      SSR Broken (Client-Side Only)
      <nuxt-link to="/ssr-working-use-async-data" class="back-link-title">→</nuxt-link>
    </h1>
    <p>
      This page intentionally breaks SSR by trying to access the <code>window</code> object on the server.
      The <code>window</code> object is a browser-specific global and does not exist in the Node.js environment where the server-side rendering happens. <strong>Check browser console.</strong>
    </p>
    <p>
      <strong>The Problem:</strong>
      When the Nuxt server tries to render this page, it will encounter an error because <code>window</code> is not defined.
      This will cause the SSR process to fail for this page. Nuxt will then fall back to client-side rendering.
      You can see this by looking at the terminal where you ran `npm run dev`. You should see an error message.
    </p>
    <p>
      <strong>The Solution:</strong>
      To fix this, you should only access client-side objects within the <code>onMounted</code> lifecycle hook or by checking <code>process.client</code>.
    </p>
    <p v-if="width">
      Window width: {{ width }}
    </p>
    <hr>
    <img src="/Diagra-flow-ssr.svg" alt="SSR Flow Diagram" width="500" @click="showModal = true" style="cursor: pointer;" />
    <br />
    <nuxt-link to="/" class="back-link">Back to Home</nuxt-link>

    <Modal :show="showModal" @close="showModal = false">
      <img src="/Diagra-flow-ssr.svg" alt="SSR Flow Diagram" />
    </Modal>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';

const showModal = ref(false);

const width = ref(0);

// This will cause an error on the server
// width.value = window.innerWidth;

console.log("### SSR Broken Client Side ###");
// This is the correct way to access window
onMounted(() => {
  width.value = window.innerWidth;
});
</script>

<style scoped>
.back-link {
  display: inline-block;
  margin-top: 1rem;
  padding: 0.75rem 1.25rem;
  border-radius: 8px;
  background-color: #f0f0f0;
  color: #333;
  text-decoration: none;
  font-weight: 500;
  transition: background-color 0.2s ease;
}

.back-link:hover {
  background-color: #e0e0e0;
}

.back-link-title {
  text-decoration: none;
  color: #333;
  margin-right: 1rem;
}
</style>
