<template>
  <div class="max-w-xl mx-auto mt-10 bg-white p-8 rounded-lg shadow-md">
    <h2 class="text-2xl font-bold mb-6 text-gray-800 text-center">
      Редактировать пост
    </h2>
    <form class="space-y-5">
      <div>
        <label class="block text-gray-700 mb-2" for="title">Заголовок</label>
        <input
          id="title"
          v-model="postsStore.post.title"
          type="text"
          class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          placeholder="Введите заголовок"
        />
      </div>
      <div>
        <label class="block text-gray-700 mb-2" for="body">Текст</label>
        <textarea
          id="body"
          v-model="postsStore.post.body"
          rows="5"
          class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          placeholder="Введите текст поста"
        ></textarea>
      </div>
      <div>
        <label class="block text-gray-700 mb-2" for="author">Автор</label>
        <input
          id="author"
          v-model="postsStore.post.author"
          type="text"
          class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          placeholder="Имя автора"
        />
      </div>
      <div>
        <label class="block text-gray-700 mb-2" for="image"
          >Изображение (URL)</label
        >
        <input
          id="image"
          v-model="postsStore.post.image"
          type="text"
          class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          placeholder="Ссылка на изображение"
        />
      </div>
      <div>
        <label class="block text-gray-700 mb-2" for="category">Категория</label>
        <input
          id="category"
          v-model="postsStore.post.category"
          type="text"
          class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          placeholder="Категория"
        />
      </div>
      <button
        @click.prevent="postsStore.updatePost"
        type="submit"
        class="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition font-semibold"
      >
        Сохранить изменения
      </button>
    </form>
  </div>
</template>

<script setup>
import { onMounted, reactive } from "vue";
import { usePostsStore } from "../../../stores/posts";

const postsStore = usePostsStore();
onMounted(() => {
  postsStore.getPost();
});
</script>

<style>
</style>