<template>
  <div class="max-w-4xl mx-auto">
    <h1 class="text-3xl font-bold text-center mb-8 text-gray-800">
      Добро пожаловать в Admin Panel
    </h1>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div class="card">
        <h2 class="text-xl font-semibold mb-4 text-gray-800">
          Управление постами
        </h2>
        <p class="text-gray-600 mb-4">Создавайте и редактируйте посты</p>
        <router-link
          :to="{ name: 'admin.posts.index' }"
          class="btn-primary inline-block"
        >
          Перейти к постам
        </router-link>
      </div>
      <div class="card">
        <h2 class="text-xl font-semibold mb-4 text-gray-800">Дашборд</h2>
        <p class="text-gray-600 mb-4">Просмотр статистики и метрик</p>
        <router-link
          :to="{ name: 'admin.dashboard.index' }"
          class="btn-primary inline-block"
        >
          Открыть дашборд
        </router-link>
      </div>
    </div>
  </div>
</template>