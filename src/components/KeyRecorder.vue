<template>
  <div class="flex items-center gap-1">
    <el-input v-model="modelValue" readonly placeholder="点击录制" @keydown="record" />
    <el-button size="small" @click="clear">清空</el-button>
  </div>
</template>

<script setup>
import { defineModel } from 'vue'
const modelValue = defineModel()
function record(e) {
  e.preventDefault()
  const key = e.key.toLowerCase()
  const arr = modelValue.value ? modelValue.value.split(',') : []
  if (!arr.includes(key)) arr.push(key)
  modelValue.value = arr.join(',')
}
function clear() { modelValue.value = '' }
</script>