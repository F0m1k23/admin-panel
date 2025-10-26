<template>
  <div
    class="post max-w-2xl mx-auto bg-white rounded-xl shadow-md overflow-hidden mt-8 p-8"
  >
    <h2 class="text-2xl font-bold text-gray-800 mb-2">
      Пост №{{ postsStore.post.id }}
    </h2>
    <h3 class="text-xl font-semibold text-gray-700 mb-4">
      {{ postsStore.post.title }}
    </h3>
    <div v-if="postsStore.post.image" class="mb-4 flex justify-center">
      <img
        :src="postsStore.post.image"
        :alt="postsStore.post.title"
        class="rounded-lg shadow max-h-80 object-contain"
        style="max-width: 100%; height: auto"
      />
    </div>
    <div class="flex flex-wrap gap-4 mb-4 text-gray-600 text-sm">
      <p>
        <span class="font-semibold">Автор:</span> {{ postsStore.post.author }}
      </p>
      <p>
        <span class="font-semibold">Категория:</span>
        {{ postsStore.post.category }}
      </p>
      <p>
        <span class="font-semibold">Дата:</span>
      </p>
      <p>
        <span class="font-semibold">Просмотры:</span>
        {{ postsStore.post.views }}
      </p>
    </div>
    <div class="post-body prose max-w-none" v-html="postsStore.post.body"></div>
  </div>
</template>

<script setup>
import { onMounted, reactive } from "vue";
import { usePostsStore } from "../../../stores/posts";
const postsStore = usePostsStore();
onMounted(() => {
  postsStore.getPost();
});
defineOptions({
  name: "show",
});
</script>

<style>
</style>