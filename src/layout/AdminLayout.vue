<template>
  <div class="min-h-screen bg-gradient-to-br from-gray-100 to-emerald-100">
    <header
      class="w-full p-4 bg-white shadow-md flex items-center justify-between border-b border-gray-200"
    >
      <div class="text-2xl font-bold text-emerald-600 tracking-wide">
        Admin Panel
      </div>
      <!-- Можно добавить сюда навигацию или профиль -->
    </header>
    <main class="flex">
      <aside
        class="min-h-screen bg-gradient-to-b from-emerald-600 to-teal-800 py-6 w-64 border-r border-gray-200 flex flex-col"
      >
        <ul class="space-y-2">
          <li>
            <router-link
              :to="{ name: 'admin.posts.index' }"
              class="flex items-center px-4 py-3 rounded-lg text-white hover:bg-emerald-700 transition-colors font-medium"
              active-class="bg-emerald-700"
            >
              <span class="material-icons mr-2">Posts</span>
            </router-link>
          </li>
          <li>
            <router-link
              :to="{ name: 'admin.dashboard.index' }"
              class="flex items-center px-4 py-3 rounded-lg text-white hover:bg-emerald-700 transition-colors font-medium"
              active-class="bg-emerald-700"
            >
              <span class="material-icons mr-2">Dashboard</span>
            </router-link>
          </li>
        </ul>
      </aside>
      <article class="flex-1 min-h-screen bg-white p-8 shadow-lg">
        <slot></slot>
      </article>
    </main>
  </div>
</template>
<script setup></script>