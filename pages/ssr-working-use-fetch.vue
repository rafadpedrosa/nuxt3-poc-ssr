<template>
  <div>
    <h1 style="text-align: center">
      <nuxt-link to="/ssr-working-use-async-data-composable" class="back-link-title">←</nuxt-link>
      SSR Working with <code>useFetch</code>
    </h1>
    <p>
      This page demonstrates a successful Server-Side Rendering (SSR) scenario using <code>useFetch</code>.
      The data below is fetched from a public API on the server and rendered into the initial HTML.
    </p>
    <p>
      <strong>How it works:</strong>
      When you request this page, the Nuxt server calls the <code>useFetch</code> hook. The server then waits for the API call to complete, renders the component with the fetched data, and sends the complete HTML to your browser. Your browser can then display the page immediately without needing to fetch the data again on the client.
    </p>
    <div v-if="pending">
      Loading...
    </div>
    <div v-else-if="error">
      Error: {{ error.message }}
    </div>
    <div v-else>
      <h2>{{ post.title }}</h2>
      <p>{{ post.body }}</p>
    </div>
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
import { ref } from 'vue';

const showModal = ref(false);

const { data: post, pending, error } = await useFetch('https://jsonplaceholder.typicode.com/posts/1', {
  lazy: false, // lazy: false is the default, but we're being explicit for clarity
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
