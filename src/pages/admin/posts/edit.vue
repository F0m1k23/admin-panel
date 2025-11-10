<template>
  <div class="max-w-2xl mx-auto space-y-6">
    <h1 class="text-2xl font-bold text-gray-800">Редактировать пост</h1>

    <form class="card space-y-4" @submit.prevent="postsStore.updatePost">
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1"
          >Заголовок</label
        >
        <input
          v-model="postsStore.post.title"
          type="text"
          class="input-primary"
          placeholder="Введите заголовок"
        />
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1"
          >Текст</label
        >
        <textarea
          v-model="postsStore.post.body"
          rows="5"
          class="input-primary"
          placeholder="Введите текст поста"
        ></textarea>
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1"
          >Автор</label
        >
        <input
          v-model="postsStore.post.author"
          type="text"
          class="input-primary"
          placeholder="Имя автора"
        />
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1"
          >Изображение (URL)</label
        >
        <input
          v-model="postsStore.post.image"
          type="text"
          class="input-primary"
          placeholder="Ссылка на изображение"
        />
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1"
          >Категория</label
        >
        <input
          v-model="postsStore.post.category"
          type="text"
          class="input-primary"
          placeholder="Категория"
        />
      </div>

      <div class="flex space-x-3">
        <button type="submit" class="btn-primary">Сохранить изменения</button>
        <router-link :to="{ name: 'admin.posts.index' }" class="btn-secondary">
          Отмена
        </router-link>
      </div>
    </form>
  </div>
</template>

<script setup>
import { onMounted } from "vue";
import { usePostsStore } from "../../../stores/posts";

const postsStore = usePostsStore();
onMounted(() => {
  postsStore.getPost();
});
</script>