# Nuxt 3 SSR Proof of Concept

This project is a hands-on guide to understanding Server-Side Rendering (SSR) in Nuxt 3. It provides a series of clear, commented examples that demonstrate how SSR works, its benefits, and common pitfalls.

## What is SSR?

SSR is a technique where the server renders the initial HTML of a page before sending it to the client. This means the user sees a fully rendered page almost instantly, which is great for both user experience and SEO. Nuxt 3 is an SSR-first framework, meaning it's designed to make SSR as easy as possible.

## How to Use This Project

1.  **Install dependencies:**
    ```bash
    npm install
    ```
2.  **Run the development server:**
    ```bash
    npm run dev
    ```
3.  **Explore the pages:** Open your browser to `http://localhost:3000`. The navigation bar now includes a dropdown menu with all the SSR examples. Each page explains a specific SSR concept.

## The Examples

*   **[1. SSR with `useFetch`](http://localhost:3000/ssr-working-use-fetch):** Demonstrates a basic, successful SSR implementation with `useFetch`.
*   **[2. SSR with `useAsyncData`](http://localhost:3000/ssr-working-use-async-data):** Shows how to use `useAsyncData` and simulates a slow API call with a random delay.
*   **[3. SSR Broken (Client-side)](http://localhost:3000/ssr-broken-client-side):** Intentionally breaks SSR by using client-side only APIs on the server.
*   **[4. SSR Broken (API Error)](http://localhost:3000/ssr-broken-api-error):** Simulates an API error during the SSR process to show how Nuxt handles it.
*   **[5. SSR with Composables](http://localhost:3000/ssr-working-use-async-data-composable):** Demonstrates how to use `useAsyncData` with a custom composable for more complex data fetching scenarios.

## Key Takeaways

*   **`useFetch` and `useAsyncData` are your friends:** They are essential for fetching data in a way that's compatible with SSR.
*   **Always return a value:** When using `useAsyncData` or `useFetch`, ensure your function always returns a value. If it returns `null` or `undefined`, Nuxt will re-run the function on the client side.
*   **Be mindful of the environment:** Code that runs on the server doesn't have access to browser-specific objects like `window` or `document`.
*   **Error handling is crucial:** Gracefully handle potential errors during data fetching to avoid breaking the entire page.

