import { defineEventHandler } from 'h3';

export default defineEventHandler(async () => {
  const delay = Math.random() * 3000; // Random delay between 0 and 5 seconds
  await new Promise(resolve => setTimeout(resolve, delay));

  const response = await fetch('https://jsonplaceholder.typicode.com/posts/2');
  const data = await response.json();

  return data;
});
