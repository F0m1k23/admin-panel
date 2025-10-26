<template>
  <div
    class="max-w-3xl mx-auto bg-white rounded-xl shadow-md overflow-hidden mt-8 p-8"
  >
    <h2 class="text-2xl font-bold text-gray-800 mb-6">Создать новый пост</h2>
    <form>
      <div class="mb-4">
        <label class="block text-gray-700 font-semibold mb-2" for="title"
          >Заголовок</label
        >
        <input
          type="text"
          id="title"
          v-model="post.title"
          class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Введите заголовок поста"
        />
      </div>
      <div class="mb-4">
        <label class="block text-gray-700 font-semibold mb-2" for="body"
          >Содержание</label
        >
        <textarea
          id="body"
          v-model="post.body"
          rows="6"
          class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Введите содержание поста"
        ></textarea>
      </div>
      <div class="mb-4">
        <label class="block text-gray-700 font-semibold mb-2" for="author"
          >Автор</label
        >
        <input
          type="text"
          id="author"
          v-model="post.author"
          class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Введите имя автора"
        />
      </div>
      <div class="mb-4">
        <label class="block text-gray-700 font-semibold mb-2" for="category"
          >Категория</label
        >
        <input
          type="text"
          id="category"
          v-model="post.category"
          class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Введите категорию поста"
        />
      </div>
      <div class="mb-6">
        <label class="block text-gray-700 font-semibold mb-2" for="image"
          >Изображение (URL)</label
        >
        <input
          type="text"
          id="image"
          v-model="post.image"
          class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Введите URL изображения"
        />
      </div>
      <div class="mb-6">
        <div class="mb-3">
          <ul>
            <li class="text-red-500 mb-1" v-for="err in errorArr" :key="err">
              {{ err }}
            </li>
          </ul>
        </div>
        <button
          @click.prevent="createPost"
          type="submit"
          class="px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold rounded-xl hover:from-blue-600 hover:to-indigo-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center gap-2 cursor-pointer"
        >
          Создать пост
        </button>
      </div>
    </form>
  </div>
</template>

<script setup>
import axios from "axios";
import { onMounted, reactive, ref, watch } from "vue";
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
    console.log(errorArr.value);
    return;
  }
  axios.post("http://localhost:3000/posts", post).then((res) => {
    console.log(res);
    post.title = "";
    post.body = "";
    post.author = "";
    post.image = "";
    post.category = "";

    // Очистка ошибок
    errorArr.value = [];
  });
};
defineOptions({
  name: "create",
});
watch(
  (post) => {
    if (flag.value) {
      validate();
      flag.value = false;
    }
  },
  { deep: true }
);
</script>

<style>
</style>