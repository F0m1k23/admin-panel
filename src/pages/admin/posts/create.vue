<template>
  <div class="max-w-2xl mx-auto space-y-6">
    <h1 class="text-2xl font-bold text-gray-800">Создать новый пост</h1>

    <form class="card space-y-4" @submit.prevent="createPost">
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1"
          >Заголовок</label
        >
        <input
          type="text"
          v-model="post.title"
          class="input-primary"
          placeholder="Введите заголовок поста"
        />
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1"
          >Содержание</label
        >
        <textarea
          v-model="post.body"
          rows="6"
          class="input-primary"
          placeholder="Введите содержание поста"
        ></textarea>
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1"
          >Автор</label
        >
        <input
          type="text"
          v-model="post.author"
          class="input-primary"
          placeholder="Введите имя автора"
        />
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1"
          >Категория</label
        >
        <input
          type="text"
          v-model="post.category"
          class="input-primary"
          placeholder="Введите категорию поста"
        />
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1"
          >Изображение (URL)</label
        >
        <input
          type="text"
          v-model="post.image"
          class="input-primary"
          placeholder="Введите URL изображения"
        />
      </div>

      <!-- Ошибки -->
      <div
        v-if="errorArr.length > 0"
        class="bg-red-50 border border-red-200 rounded p-3"
      >
        <ul class="text-sm text-red-600">
          <li v-for="err in errorArr" :key="err">{{ err }}</li>
        </ul>
      </div>

      <!-- Кнопки -->
      <div class="flex space-x-3">
        <button type="submit" class="btn-primary">Создать пост</button>
        <router-link :to="{ name: 'admin.posts.index' }" class="btn-secondary">
          Отмена
        </router-link>
      </div>
    </form>
  </div>
</template>

<script setup>
import axios from "axios";
import { reactive, ref, watch } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();
const flag = ref(false);
const errorArr = ref([]);
const post = reactive({
  title: "",
  body: "",
  author: "",
  image: "",
  category: "",
});

const validate = () => {
  flag.value = true;
  errorArr.value = [];
  if (post.title.trim() === "") {
    errorArr.value.push("Введите заголовок");
  }
  if (post.category.trim() === "") {
    errorArr.value.push("Введите категорию");
  }
  if (post.body.trim() === "") {
    errorArr.value.push("Введите текст поста");
  }
};

const createPost = () => {
  validate();
  if (errorArr.value.length > 0) {
    return;
  }

  axios
    .post("http://localhost:3000/posts", post)
    .then((res) => {
      console.log("Пост создан:", res.data);
      router.push({ name: "admin.posts.index" });
    })
    .catch((error) => {
      console.error("Ошибка создания поста:", error);
      errorArr.value.push("Ошибка при создании поста. Попробуйте еще раз.");
    });
};

defineOptions({
  name: "create",
});

watch(
  () => post,
  () => {
    if (flag.value) {
      validate();
      flag.value = false;
    }
  },
  { deep: true }
);
</script>