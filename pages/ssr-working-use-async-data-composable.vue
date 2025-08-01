<template>
  <div>
    <h1 style="text-align: center">
      <nuxt-link to="/ssr-working-use-async-data" class="back-link-title">←</nuxt-link>
      SSR Working with <code>useAsyncData + COMPOSABLE (blocking + lazy false)</code>
      <nuxt-link to="/ssr-working-use-fetch" class="back-link-title">→</nuxt-link>
    </h1>

    <strong>It was slow right? Refresh a few times, navigate to this page and check the code + browser network + console</strong>
<p>
  This page demonstrates how to use a custom composable with <code>useAsyncData</code> for server-side rendering (SSR).
  By leveraging composables, you can encapsulate and reuse async logic beyond simple data fetching.
</p>
<p>
  <strong>How it works: </strong>
  <code>useAsyncData</code> accepts a unique key and an async function, often provided by a composable.
  During SSR, the server runs this function, waits for the result, and renders the page with the resolved data.
  This approach is ideal for complex scenarios, such as combining data from multiple sources or handling advanced async operations.
</p>
    <div v-if="pending && !isPageDataLoaded">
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

const { callApi, isPageDataLoaded } = useApiCall();

console.log("### SSR client ")
const { data: post, pending, error } = await useAsyncData('post', () => {
  console.log("### SSR server Working with asyncData -  should not be called on FE")

  return callApi();
}, {
  lazy: false, // Ensures the data is fetched immediately on server-side rendering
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
