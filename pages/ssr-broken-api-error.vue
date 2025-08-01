<template>
  <div>
    <h1 style="text-align: center;">
      <nuxt-link to="/" class="back-link-title">←</nuxt-link>
      SSR Broken (API Error)
      <nuxt-link to="/ssr-broken-client-side" class="back-link-title">→</nuxt-link>
    </h1>
    <p>
      This page demonstrates what happens when an API call fails during the SSR process.
      We are intentionally calling an API endpoint that doesn't exist.
    </p>
    <p>
      <strong>How Nuxt handles it:</strong>
      When the <code>useFetch</code> call fails on the server, Nuxt catches the error and stores it in the <code>error</code> ref.
      The page is still server-rendered, but now it includes the error message.
      This is a graceful way to handle errors without crashing the entire application.
    </p>
    <div v-if="pending">
      Loading...
    </div>
    <div v-else-if="error">
      <h2>Error fetching data</h2>
      <p>
        <strong>Status:</strong> {{ error.statusCode }}
      </p>
      <p>
        <strong>Message:</strong> {{ error.message }}
      </p>
    </div>
    <div v-else>
      <!-- This will not be rendered -->
      <h2>Post</h2>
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

console.log("### SSR broken api error page ###");
const { data: post, pending, error } = await useFetch('https://jsonplaceholder.typicode.com/posts/this-does-not-exist');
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
