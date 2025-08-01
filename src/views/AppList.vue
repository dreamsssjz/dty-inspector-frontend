<template>
  <div class="p-6 max-w-4xl mx-auto">
    <h1 class="text-2xl font-bold mb-4">电投壹应用巡检系统</h1>

    <!-- 新建系统 -->
    <el-input v-model="newApp" placeholder="新建巡检系统名称" style="width:260px" />
    <el-button type="primary" class="ml-2" @click="createApp">新建</el-button>

    <!-- 系统列表 -->
    <div class="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
      <div v-for="sys in systems" :key="sys.name"
           class="border rounded p-4 shadow cursor-pointer hover:shadow-lg"
           @click="$router.push('/' + sys.name)">
        <h2 class="text-lg font-semibold">{{ sys.name }}</h2>
        <p class="text-sm text-gray-600">{{ sys.functions.length }} 个功能</p>
        <p class="text-xs text-gray-400 mt-1">上次运行：{{ sys.lastRun || '未运行' }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
const newApp = ref('')
const systems = ref([])

const createApp = () => {
  const name = newApp.value.trim()
  if (!name) return
  systems.value.push({ name, functions: [], lastRun: null })
  localStorage.setItem('dtySystems', JSON.stringify(systems.value))
  newApp.value = ''
}
onMounted(() => {
  systems.value = JSON.parse(localStorage.getItem('dtySystems') || '[]')
})
</script>