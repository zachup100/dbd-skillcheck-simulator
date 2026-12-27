<script setup>
  import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
  import Skillcheck from '@/plugins/drawer/skillcheck'
  import GameState from '@/plugins/store/gameState'

  const { modifiers } = GameState.getState()
  const canvas = ref(null)
  let dial = null
  let observer = null

  function draw () {
    const size = canvas.value?.clientWidth
    if (!size) {
      return // hidden on narrow screens
    }
    dial.resize(size)
    dial.line = 2
    dial.ctx.save()
    dial.ctx.translate(size / 2, size / 2)
    dial.drawDial(dial.preview)
    dial.ctx.restore()
  }

  watch(() => [modifiers.greatSize, modifiers.goodSize], draw)

  onMounted(() => {
    dial = new Skillcheck(canvas.value, 'generator')
    observer = new ResizeObserver(draw)
    observer.observe(canvas.value)
  })
  onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <canvas ref="canvas" aria-label="Preview of the generator skill check zones" role="img" />
</template>

<style scoped>
canvas { display: block; width: 100%; aspect-ratio: 1; }
</style>
