<script setup>
import { BeakerIcon, PencilIcon, TrashIcon } from "@heroicons/vue/24/solid";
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
  <div class="min-h-screen py-8 px-6">
    <div class="max-w-7xl mx-auto">
      <!-- Header -->
      <div
        class="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4"
      >
        <h1
          class="text-3xl sm:text-4xl font-bold text-gray-800 text-center sm:text-left"
        >
          Manage Posts
        </h1>
        <router-link
          class="px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold rounded-xl hover:from-blue-600 hover:to-indigo-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center gap-2"
          :to="{ name: 'admin.posts.create' }"
        >
          <PencilIcon class="size-5" />
          Create New Post
        </router-link>
      </div>

      <!-- Posts Count -->
      <div class="mb-6 text-center sm:text-left">
        <span
          class="inline-block px-4 py-2 bg-white rounded-full text-sm font-medium text-gray-700 shadow-sm"
        >
          Total Posts: {{ postsStore.posts.length }}
        </span>
      </div>

      <!-- Table Container -->
      <div
        class="bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl border border-white/20 overflow-hidden"
      >
        <div class="overflow-x-auto">
          <table class="w-full">
            <thead>
              <tr
                class="bg-gradient-to-r from-gray-50 to-blue-50/50 border-b border-gray-200"
              >
                <th
                  class="px-4 sm:px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider"
                >
                  ID
                </th>
                <th
                  class="px-4 sm:px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider"
                >
                  Title
                </th>
                <th
                  class="px-4 sm:px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider hidden sm:table-cell"
                >
                  Author
                </th>
                <th
                  class="px-4 sm:px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider hidden md:table-cell"
                >
                  Preview
                </th>
                <th
                  class="px-4 sm:px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider hidden lg:table-cell"
                >
                  Category
                </th>
                <th
                  class="px-4 sm:px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider"
                >
                  Actions
                </th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-100/50">
              <tr
                v-for="post in postsStore.posts"
                :key="post.id"
                class="hover:bg-blue-50/30 transition-all duration-200 group"
              >
                <!-- ID -->
                <td class="px-4 sm:px-6 py-4 whitespace-nowrap">
                  <router-link
                    :to="{ name: 'admin.posts.show', params: { id: post.id } }"
                    class="text-sm font-medium text-blue-600 hover:text-blue-800 transition-colors inline-flex items-center gap-1"
                  >
                    #{{ post.id }}
                  </router-link>
                </td>

                <!-- Title -->
                <td class="px-4 sm:px-6 py-4">
                  <router-link
                    :to="{ name: 'admin.posts.show', params: { id: post.id } }"
                    class="text-base font-semibold text-gray-900 hover:text-blue-700 transition-colors line-clamp-2"
                  >
                    {{ post.title }}
                  </router-link>
                  <!-- Mobile only author -->
                  <div class="sm:hidden mt-1">
                    <span class="text-xs text-gray-500"
                      >by {{ post.author }}</span
                    >
                  </div>
                </td>

                <!-- Author -->
                <td
                  class="px-4 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-600 hidden sm:table-cell"
                >
                  {{ post.author }}
                </td>

                <!-- Body Preview -->
                <td class="px-4 sm:px-6 py-4 hidden md:table-cell">
                  <div class="text-sm text-gray-600 line-clamp-2 max-w-xs">
                    {{ post.body }}
                  </div>
                </td>

                <!-- Category -->
                <td class="px-4 sm:px-6 py-4 hidden lg:table-cell">
                  <span
                    class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
                  >
                    {{ post.category }}
                  </span>
                </td>

                <!-- Actions -->
                <td class="px-4 sm:px-6 py-4 whitespace-nowrap">
                  <div class="flex items-center gap-2">
                    <router-link
                      :to="{
                        name: 'admin.posts.edit',
                        params: { id: post.id },
                      }"
                      class="p-2 text-blue-500 hover:text-blue-700 hover:bg-blue-100 rounded-lg transition-all duration-200"
                      title="Edit"
                    >
                      <PencilIcon class="size-4 sm:size-5" />
                    </router-link>
                    <button
                      @click.prevent="postsStore.deletePost(post)"
                      class="p-2 text-red-500 hover:text-red-700 hover:bg-red-100 rounded-lg transition-all duration-200"
                      title="Delete"
                    >
                      <TrashIcon class="size-4 sm:size-5 cursor-pointer" />
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Empty State -->
        <div v-if="postsStore.posts.length === 0" class="text-center py-12">
          <div class="text-gray-400 mb-4">
            <PencilIcon class="size-12 mx-auto" />
          </div>
          <p class="text-gray-500 text-lg font-medium">No posts found</p>
          <p class="text-gray-400 text-sm mt-1">
            Create your first post to get started
          </p>
        </div>
      </div>

      <!-- Mobile Category Tags -->
      <div class="flex flex-wrap gap-2 mt-4 sm:hidden">
        <span
          v-for="category in [...new Set(posts.map((p) => p.category))]"
          :key="category"
          class="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
        >
          {{ category }}
        </span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.backdrop-blur-sm {
  backdrop-filter: blur(4px);
}
</style>