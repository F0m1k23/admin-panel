<template>
  <div class="max-w-4xl mx-auto space-y-6">
    <!-- Заголовок -->
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-bold text-gray-800">
          {{ postsStore.post.title }}
        </h1>
        <p class="text-gray-600">Пост №{{ postsStore.post.id }}</p>
      </div>
      <div class="flex space-x-2">
        <router-link
          :to="{ name: 'admin.posts.edit', params: { id: postsStore.post.id } }"
          class="btn-primary"
        >
          Редактировать
        </router-link>
        <router-link :to="{ name: 'admin.posts.index' }" class="btn-secondary">
          Назад
        </router-link>
      </div>
    </div>

    <!-- Информация о посте -->
    <div class="card">
      <div
        class="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-600 mb-6"
      >
        <div>
          <span class="font-medium">Автор:</span> {{ postsStore.post.author }}
        </div>
        <div>
          <span class="font-medium">Категория:</span>
          {{ postsStore.post.category }}
        </div>
        <div><span class="font-medium">ID:</span> {{ postsStore.post.id }}</div>
        <div>
          <span class="font-medium">Дата:</span>
          {{ new Date().toLocaleDateString("ru-RU") }}
        </div>
      </div>

      <!-- Изображение -->
      <div v-if="postsStore.post.image" class="mb-6">
        <img
          :src="postsStore.post.image"
          :alt="postsStore.post.title"
          class="w-full max-w-md mx-auto rounded-lg shadow-sm"
        />
      </div>

      <!-- Содержание -->
      <div class="prose max-w-none">
        <h3 class="text-lg font-semibold text-gray-800 mb-3">Содержание:</h3>
        <div class="text-gray-700 leading-relaxed whitespace-pre-wrap">
          {{ postsStore.post.body }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from "vue";
import { usePostsStore } from "../../../stores/posts";
const postsStore = usePostsStore();
onMounted(() => {
  postsStore.getPost();
});
defineOptions({
  name: "show",
});
</script>