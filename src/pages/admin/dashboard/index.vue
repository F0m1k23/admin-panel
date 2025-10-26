<template>
  <div class="min-h-screen p-6">
    <!-- Заголовок -->
    <header class="mb-6">
      <h1 class="text-2xl font-bold text-gray-800">Dashboard</h1>
      <p class="text-gray-500">Общая статистика и последние действия</p>
    </header>

    <!-- Карточки KPI -->
    <section class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
      <div class="bg-white rounded-xl shadow p-4">
        <p class="text-gray-500 text-sm">Пользователи</p>
        <h2 class="text-2xl font-bold">1,245</h2>
      </div>
      <div class="bg-white rounded-xl shadow p-4">
        <p class="text-gray-500 text-sm">Заказы</p>
        <h2 class="text-2xl font-bold">320</h2>
      </div>
      <div class="bg-white rounded-xl shadow p-4">
        <p class="text-gray-500 text-sm">Доход</p>
        <h2 class="text-2xl font-bold">$12,430</h2>
      </div>
      <div class="bg-white rounded-xl shadow p-4">
        <p class="text-gray-500 text-sm">Ошибки</p>
        <h2 class="text-2xl font-bold text-red-500">3</h2>
      </div>
    </section>

    <!-- График (заглушка) -->
    <section class="bg-white rounded-xl shadow p-6 mb-6">
      <h2 class="text-lg font-bold mb-4">Активность за неделю</h2>
      <div class="h-40 flex items-center justify-center text-gray-400">
        Тут будет график 📊
      </div>
    </section>

    <!-- Последние действия -->
    <section class="bg-white rounded-xl shadow p-6">
      <h2 class="text-lg font-bold mb-4">Последние действия</h2>
      <table class="w-full text-left border-collapse">
        <thead>
          <tr class="text-gray-500 text-sm border-b">
            <th class="py-2">Дата</th>
            <th class="py-2">Событие</th>
            <th class="py-2">Пользователь</th>
          </tr>
        </thead>
        <tbody class="text-sm">
          <tr class="border-b">
            <td class="py-2">03.10.2025</td>
            <td class="py-2">Создан заказ</td>
            <td class="py-2">Иван Иванов</td>
          </tr>
          <tr class="border-b">
            <td class="py-2">02.10.2025</td>
            <td class="py-2">Добавлен новый пользователь</td>
            <td class="py-2">Мария Петрова</td>
          </tr>
          <tr>
            <td class="py-2">02.10.2025</td>
            <td class="py-2">Ошибка оплаты</td>
            <td class="py-2">Неизвестный</td>
          </tr>
        </tbody>
      </table>
    </section>
  </div>
</template>


<script setup>
defineOptions({
  name: "Index",
});
</script>

<style>
</style>