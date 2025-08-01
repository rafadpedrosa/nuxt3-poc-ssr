<script lang="ts" setup>
const textCodeOne = `const isPageLoaded = ref<LabeledChargeCurrencyExchangeRate | null>(null); // This is not SSR friendly!`
const textCodeTwo = `const isPageLoaded = useState('page-local-currency-eligible', () => true); // This is SSR friendly!`
</script>

<template>
  <div>
    <h1 style="text-align: center;">
      Welcome to the Nuxt 3 SSR Proof of Concept
      <nuxt-link to="/ssr-broken-api-error" class="back-link-title">→</nuxt-link>
    </h1>
    <p>
      This project is designed to demonstrate how Server-Side Rendering (SSR) works in Nuxt 3.
      Navigate to the different pages to see various SSR scenarios.
    </p>
    <p>
      Check the source code and open the developer tools in your browser and inspect the page source to see the pre-rendered HTML.
      You can also disable JavaScript to see that the content is still visible. Checkout this video for a quick overview of the SSR process in Nuxt 3.
    </p>
    <hr>
    <p>
      For optimal SSR performance, use <code>asyncData</code> to fetch data asynchronously—this prevents blocking rendering, improves First Contentful Paint (FCP), and enhances user experience.
      Watch the video below and review the notes for more details.
    </p>
    <i>Change the code! Have fun exploring the SSR capabilities of Nuxt 3.</i>
    <blockquote class="hint" style="margin: 10px 0;">
      <code>{{ textCodeOne }}</code> <br>is <strong>not</strong> equals to <br><code>{{ textCodeTwo }}</code> <br>
      If you intend to use a variable across server and client, use <code>useState</code> instead of <code>ref</code>. If you don't it might cause issues with SSR and the page will not fill pre rendered because it might call the function again on the client side.
    </blockquote>
    <div style="display: flex; justify-content: center; align-items: center;">
      <div class="video-container">
        <iframe
            src="https://www.youtube.com/embed/b1S5os65Urs"
            title="YouTube video player"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowfullscreen
        ></iframe>
      </div>
      <div style="display: flex; justify-content: center; align-items: center; flex-direction: column; max-width: 600px;">
      <blockquote class="hint">
        <strong>Important!</strong> When using <code>useAsyncData</code> or <code>useFetch</code>, it's crucial that the function you provide always returns a value. If the function has no explicit <code>return</code> statement, Nuxt's SSR process will consider the data as not fetched. Consequently, the same function will be executed again on the client-side, defeating the purpose of SSR for that data. This also applies to any helper function or composable called within them; ensure they always return a meaningful value.
      </blockquote>
      <blockquote class="hint">
        <code>onMounted</code> is only executed on the client-side, so it should not be used for SSR purposes. If you need to run code on both the server and client, use <code>onServerPrefetch</code> or <code>useAsyncData</code> instead.
      </blockquote>
      </div>
    </div>
  </div>
</template>

<style scoped>
nav ul {
  list-style: none;
  padding: 0;
}

nav li {
  margin: 10px 0;
}

/* video */
nav ul {
  list-style: none;
  padding: 0;
}

nav li {
  margin: 10px 0;
}

.video-container {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  max-width: 960px;
  margin: 0 auto;
}

.video-container iframe {
  flex: 1 1 560px;
  max-width: 100%;
  max-height: 80vh;
  aspect-ratio: 16 / 9;
  border: none;
}

.hint {
  background-color: #fff8e1;
  border-left: 5px solid #ffb300;
  padding: 15px;
  margin: 3px 0 0 20px;
  font-family: sans-serif;
  line-height: 1.6;
}

.hint code {
  background-color: #fff3cd;
  padding: 2px 5px;
  border-radius: 3px;
}
</style>