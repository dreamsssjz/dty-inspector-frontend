<template>
  <div class="p-6 flex gap-6">
    <!-- 左侧：功能列表 -->
    <div class="flex-1">
      <h1 class="text-2xl font-bold mb-4">{{ appName }}</h1>
      <el-button @click="drawer=true">+ 新建功能</el-button>

      <draggable v-model="functions" item-key="id" class="mt-4 space-y-2">
        <template #item="{ element }">
          <div class="border rounded p-3 shadow flex justify-between items-center">
            <span>{{ element.name }}</span>
            <div>
              <el-button size="small" @click="editFunc(element)">编辑</el-button>
              <el-button size="small" type="warning" @click="runQueue.push(element)">加入队列</el-button>
            </div>
          </div>
        </template>
      </draggable>
    </div>

    <!-- 右侧：运行队列 -->
    <div class="w-80">
      <h2 class="text-lg font-semibold mb-2">运行队列（拖拽排序）</h2>
      <draggable v-model="runQueue" item-key="id" class="min-h-40 border-2 border-dashed p-2">
        <template #item="{ element }">
          <div class="bg-blue-100 mb-1 rounded px-2 py-1">{{ element.name }}</div>
        </template>
      </draggable>
      <el-button type="success" class="mt-2 w-full" @click="runAll" :disabled="!runQueue.length">
        一键运行
      </el-button>
    </div>
  </div>

  <!-- 功能编辑抽屉 -->
  <el-drawer v-model="drawer" title="功能编辑" direction="rtl" size="500">
    <el-input v-model="form.name" placeholder="功能名称" class="mb-2" />
    <draggable v-model="form.steps" item-key="id" class="space-y-1">
      <template #item="{ element, index }">
        <div class="flex items-center gap-1 bg-gray-100 p-2 rounded">
          <el-select v-model="element.type" style="width:100px" size="small">
            <el-option label="点击" value="click" />
            <el-option label="输入" value="input" />
            <el-option label="等待" value="wait" />
            <el-option label="截图" value="screenshot" />
            <el-option label="启动" value="launch_app" />
            <el-option label="快捷键" value="hotkey" />
          </el-select>

          <!-- 点击/截图 -->
          <el-input v-if="['click','screenshot'].includes(element.type)"
                    v-model="element.image" placeholder="图片" style="width:100px" />

          <!-- 输入 -->
          <el-input v-if="element.type==='input'"
                    v-model="element.text" placeholder="内容" style="width:100px" />

          <!-- 等待 -->
          <el-input v-if="element.type==='wait'"
                    v-model="element.seconds" type="number" style="width:60px" />

          <!-- 快捷键 -->
          <KeyRecorder v-if="element.type==='hotkey'" v-model="element.keys" />

          <el-button icon="Delete" circle @click="form.steps.splice(index,1)" />
        </div>
      </template>
    </draggable>
    <el-button @click="addStep">+ 步骤</el-button>
    <template #footer>
      <el-button @click="saveFunc">保存</el-button>
    </template>
  </el-drawer>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import draggable from 'vuedraggable'
import axios from 'axios'
import KeyRecorder from '@/components/KeyRecorder.vue'

const props = defineProps({ appName: String })

const functions = ref([])
const runQueue = ref([])
const drawer = ref(false)
const form = ref({ name: '', steps: [] })

const STORAGE_KEY = `app_${props.appName}`
onMounted(() => {
  functions.value = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
})

const editFunc = (fn) => {
  form.value = fn ? JSON.parse(JSON.stringify(fn)) : { name: '', steps: [] }
  drawer.value = true
}

const saveFunc = () => {
  const f = { ...form.value, id: form.value.id || Date.now() }
  const idx = functions.value.findIndex(i => i.id === f.id)
  idx >= 0 ? functions.value.splice(idx, 1, f) : functions.value.push(f)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(functions.value))
  drawer.value = false
}

const addStep = () => form.value.steps.push({ id: Date.now(), type: 'click', image: '', wait: 2 })

const runAll = async () => {
  for (const fn of runQueue.value) {
    await axios.post('http://localhost:8000/run_task', fn)
    alert(`${fn.name} 已运行`)
  }
}
</script>