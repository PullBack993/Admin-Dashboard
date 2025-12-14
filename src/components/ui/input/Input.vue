<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '@/lib/utils'
import { useVModel } from '@vueuse/core'

const props = defineProps<{
  defaultValue?: string | number
  modelValue?: string | number
  class?: HTMLAttributes['class']
  numeric?: boolean
}>()

const emits = defineEmits<{
  (e: 'update:modelValue', payload: string | number): void
}>()

const modelValue = useVModel(props, 'modelValue', emits, {
  passive: true,
  defaultValue: props.defaultValue
})

const validateNumericInput = (event: Event) => {
  if (!props.numeric) return
  const input = event.target as HTMLInputElement
  const value = input.value
  if (value && !/^\d*\.?\d*$/.test(value)) {
    input.value = value.replace(/[^\d.]/g, '')
  }
}
</script>

<template>
  <input
    v-model="modelValue"
    :type="numeric ? 'text' : undefined"
    :class="
      cn(
        'flex h-9 w-full rounded-md border border-border bg-background/10 px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground placeholder:text-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-border focus-visible:bg-background/15 disabled:cursor-not-allowed disabled:opacity-50',
        props.class
      )
    "
    @input="validateNumericInput"
  />
</template>
