<script setup>
import { PencilIcon, TrashIcon } from "@heroicons/vue/24/solid";
defineOptions({
  name: "index",
});
import { onMounted, ref } from "vue";
import { usePostsStore } from "../../../stores/posts";
const posts = ref([]);

onMounted(() => {
  postsStore.getPosts();
});
const postsStore = usePostsStore();
</script>

<template>
  <div class="space-y-6">
    <!-- Заголовок -->
    <div class="flex justify-between items-center">
      <h1 class="text-2xl font-bold text-gray-800">Manage Posts</h1>
      <router-link :to="{ name: 'admin.posts.create' }" class="btn-primary">
        Create New Post
      </router-link>
    </div>

    <!-- Количество постов -->
    <div class="text-gray-600">Total Posts: {{ postsStore.posts.length }}</div>

    <!-- Таблица с постами -->
    <div v-if="postsStore.posts.length > 0" class="card">
      <table class="table-simple">
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Author</th>
            <th>Category</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="post in postsStore.posts" :key="post.id">
            <td>
              <router-link
                :to="{ name: 'admin.posts.show', params: { id: post.id } }"
                class="text-blue-600 hover:text-blue-800"
              >
                #{{ post.id }}
              </router-link>
            </td>
            <td>
              <router-link
                :to="{ name: 'admin.posts.show', params: { id: post.id } }"
                class="text-gray-800 hover:text-blue-600"
              >
                {{ post.title }}
              </router-link>
            </td>
            <td class="text-gray-600">{{ post.author }}</td>
            <td>
              <span class="badge badge-blue">{{ post.category }}</span>
            </td>
            <td>
              <div class="flex space-x-2">
                <router-link
                  :to="{ name: 'admin.posts.edit', params: { id: post.id } }"
                  class="text-blue-600 hover:text-blue-800"
                  title="Edit"
                >
                  <PencilIcon class="w-4 h-4" />
                </router-link>
                <button
                  @click.prevent="postsStore.deletePost(post)"
                  class="text-red-600 hover:text-red-800"
                  title="Delete"
                >
                  <TrashIcon class="w-4 h-4" />
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Пустое состояние -->
    <div v-else class="card text-center py-8">
      <p class="text-gray-500 mb-4">No posts found</p>
      <router-link :to="{ name: 'admin.posts.create' }" class="btn-primary">
        Create your first post
      </router-link>
    </div>
  </div>
</template>