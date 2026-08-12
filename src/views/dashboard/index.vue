<script setup lang="ts">
interface StatCard {
  label: string
  value: string
  trend: string
}

const stats: StatCard[] = [
  { label: '用户总数', value: '1,280', trend: '+12%' },
  { label: '今日访问', value: '3,204', trend: '+8%' },
  { label: '系统消息', value: '16', trend: '-2%' },
  { label: '待办事项', value: '5', trend: '+1' },
]
</script>

<template>
  <section class="dashboard">
    <div class="dashboard__welcome">
      <h1>欢迎使用 SaaS 管理后台</h1>
      <p>基于 Vue 3 + TypeScript + Vite 的企业级管理后台框架。</p>
    </div>

    <div class="dashboard__stats">
      <div v-for="stat in stats" :key="stat.label" class="dashboard__stat-card">
        <div class="dashboard__stat-label">{{ stat.label }}</div>
        <div class="dashboard__stat-value">{{ stat.value }}</div>
        <div class="dashboard__stat-trend">{{ stat.trend }}</div>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.dashboard {
  &__welcome {
    h1 {
      margin: 0 0 $spacing-sm;
      font-size: 22px;
    }

    p {
      margin: 0 0 $spacing-lg;
      color: $text-color-secondary;
    }
  }

  &__stats {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: $spacing-md;
  }

  &__stat-card {
    padding: $spacing-lg;
    background: $card-bg;
    border-radius: $radius-md;
    box-shadow: $shadow-sm;
  }

  &__stat-label {
    color: $text-color-secondary;
    font-size: 14px;
  }

  &__stat-value {
    margin: $spacing-sm 0;
    font-size: 28px;
    font-weight: 600;
  }

  &__stat-trend {
    font-size: 13px;
    color: $success-color;
  }
}
</style>
