<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Header -->
    <header class="bg-white shadow-sm border-b border-gray-200">
      <div class="px-4 py-3 flex items-center justify-between">
        <div class="flex items-center space-x-4">
          <!-- Кнопка меню - всегда видна слева от логотипа -->
          <button
            @click="toggleSidebar"
            class="p-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-all duration-200 shadow-sm hover:shadow-md group"
            :title="showSidebar ? 'Скрыть меню' : 'Показать меню'"
          >
            <svg
              class="w-5 h-5 transition-all duration-300 transform"
              :class="{ 'rotate-90': showSidebar, 'scale-110': !showSidebar }"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M4 6h16M4 12h16M4 18h16"
              ></path>
            </svg>
          </button>

          <h1
            class="text-xl font-bold text-blue-600 hover:text-blue-700 transition-colors"
          >
            Admin Panel
          </h1>
        </div>

        <!-- Правая часть header -->
        <div class="flex items-center space-x-2">
          <div class="text-sm text-gray-500 hidden sm:block">
            {{ new Date().toLocaleDateString("ru-RU") }}
          </div>
        </div>
      </div>
    </header>

    <div class="flex">
      <!-- Боковая панель -->
      <aside
        class="w-64 bg-white border-r border-gray-200 min-h-screen transition-all duration-300 ease-in-out shadow-sm"
        :class="{
          'transform -translate-x-full fixed z-20 h-full': !showSidebar,
          'relative shadow-md': showSidebar,
        }"
      >
        <!-- Overlay для мобильной версии -->
        <div
          v-if="!showSidebar && isMobile"
          class="fixed inset-0 bg-black bg-opacity-50 z-10"
          @click="toggleSidebar"
        ></div>

        <nav class="p-4 relative z-10">
          <div class="mb-6">
            <h2
              class="text-sm font-semibold text-gray-400 uppercase tracking-wide mb-3"
            >
              Навигация
            </h2>
            <ul class="space-y-1">
              <li>
                <router-link
                  :to="{ name: 'admin.posts.index' }"
                  @click="closeSidebarOnMobile"
                  class="nav-link flex items-center px-3 py-2.5 text-gray-700 hover:bg-blue-50 hover:text-blue-700 rounded-lg transition-all duration-200 group"
                  active-class="bg-blue-100 text-blue-700 font-medium"
                >
                  <svg
                    class="w-4 h-4 mr-3 transition-transform group-hover:scale-110"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    ></path>
                  </svg>
                  Posts
                </router-link>
              </li>
              <li>
                <router-link
                  :to="{ name: 'admin.dashboard.index' }"
                  @click="closeSidebarOnMobile"
                  class="nav-link flex items-center px-3 py-2.5 text-gray-700 hover:bg-blue-50 hover:text-blue-700 rounded-lg transition-all duration-200 group"
                  active-class="bg-blue-100 text-blue-700 font-medium"
                >
                  <svg
                    class="w-4 h-4 mr-3 transition-transform group-hover:scale-110"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z"
                    ></path>
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M8 5a2 2 0 012-2h4a2 2 0 012 2v0M8 5a2 2 0 012-2h4a2 2 0 012 2v0"
                    ></path>
                  </svg>
                  Dashboard
                </router-link>
              </li>
            </ul>
          </div>

          <!-- Быстрая статистика -->
          <div class="mt-8 pt-6 border-t border-gray-200">
            <h3
              class="text-sm font-semibold text-gray-400 uppercase tracking-wide mb-3"
            >
              Статистика
            </h3>
            <div class="space-y-2">
              <div
                class="bg-gray-50 rounded-lg p-3 hover:bg-gray-100 transition-colors"
              >
                <div class="flex items-center justify-between">
                  <span class="text-sm text-gray-600">Всего постов</span>
                  <span class="text-sm font-semibold text-gray-800">24</span>
                </div>
              </div>
              <div
                class="bg-gray-50 rounded-lg p-3 hover:bg-gray-100 transition-colors"
              >
                <div class="flex items-center justify-between">
                  <span class="text-sm text-gray-600">Опубликовано</span>
                  <span class="text-sm font-semibold text-green-600">18</span>
                </div>
              </div>
              <div
                class="bg-gray-50 rounded-lg p-3 hover:bg-gray-100 transition-colors"
              >
                <div class="flex items-center justify-between">
                  <span class="text-sm text-gray-600">Черновики</span>
                  <span class="text-sm font-semibold text-amber-600">6</span>
                </div>
              </div>
            </div>
          </div>
        </nav>
      </aside>

      <!-- Основной контент -->
      <main
        class="flex-1 p-6 transition-all duration-300 ease-in-out bg-gray-50 min-h-screen"
        :class="{ 'ml-0': !showSidebar }"
      >
        <div class="max-w-7xl mx-auto">
          <slot></slot>
        </div>
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from "vue";

const showSidebar = ref(true);
const isMobile = ref(false);

const toggleSidebar = () => {
  showSidebar.value = !showSidebar.value;
};

const closeSidebarOnMobile = () => {
  if (isMobile.value) {
    showSidebar.value = false;
  }
};

const checkScreenSize = () => {
  isMobile.value = window.innerWidth < 768;
  if (isMobile.value) {
    showSidebar.value = false;
  } else {
    showSidebar.value = true;
  }
};

onMounted(() => {
  checkScreenSize();
  window.addEventListener("resize", checkScreenSize);
});

onUnmounted(() => {
  window.removeEventListener("resize", checkScreenSize);
});
</script>