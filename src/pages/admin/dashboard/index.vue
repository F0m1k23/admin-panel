<template>
  <div class="space-y-6">
    <h1 class="text-2xl font-bold text-gray-800">Dashboard</h1>

    <!-- Простые карточки статистики -->
    <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
      <div class="dashboard-card">
        <h3 class="text-sm text-gray-500">Пользователи</h3>
        <p class="text-2xl font-bold">1,245</p>
      </div>
      <div class="dashboard-card">
        <h3 class="text-sm text-gray-500">Заказы</h3>
        <p class="text-2xl font-bold">320</p>
      </div>
      <div class="dashboard-card">
        <h3 class="text-sm text-gray-500">Доход</h3>
        <p class="text-2xl font-bold">$12,430</p>
      </div>
      <div class="dashboard-card">
        <h3 class="text-sm text-gray-500">Ошибки</h3>
        <p class="text-2xl font-bold text-red-500">3</p>
      </div>
    </div>

    <!-- Таблица последних действий -->
    <div class="card">
      <h2 class="text-lg font-semibold mb-4 text-gray-800">
        Последние действия
      </h2>
      <table class="table-simple">
        <thead>
          <tr>
            <th>Дата</th>
            <th>Событие</th>
            <th>Пользователь</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>03.10.2025</td>
            <td>Создан заказ</td>
            <td>Иван Иванов</td>
          </tr>
          <tr>
            <td>02.10.2025</td>
            <td>Добавлен новый пользователь</td>
            <td>Мария Петрова</td>
          </tr>
          <tr>
            <td>02.10.2025</td>
            <td>Ошибка оплаты</td>
            <td>Неизвестный</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
defineOptions({
  name: "Index",
});
</script>