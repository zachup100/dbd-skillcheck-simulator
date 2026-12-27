<script setup>
  import { onBeforeUnmount, onMounted, ref } from 'vue'
  import { CHECKS } from '@/plugins/game/engine'
  import Skillcheck from '@/plugins/drawer/skillcheck'
  import GameState from '@/plugins/store/gameState'

  const { modifiers } = GameState.getState()
  const canvas = ref(null)
  let dial = null
  let frame = 0
  let last = null
  let angle = 0

  // Redrawn every frame, so slider changes show at once.
  function draw (now) {
    frame = requestAnimationFrame(draw)
    // Turned by the time since the last frame: a new speed then carries on without a jump.
    const elapsed = last === null ? 0 : Math.min(50, now - last)
    last = now
    angle = (angle + elapsed * 360 * modifiers.speed / CHECKS.generator.rotation) % 360

    const size = canvas.value.clientWidth
    if (!size) {
      return // hidden on narrow screens
    }
    if (size !== dial.size) {
      dial.resize(size)
    }
    dial.line = 2
    dial.ctx.clearRect(0, 0, size, size)
    dial.ctx.save()
    dial.ctx.translate(size / 2, size / 2)
    dial.drawDial(dial.preview)
    dial.drawNeedle(angle, 1)
    dial.ctx.restore()
  }

  onMounted(() => {
    dial = new Skillcheck(canvas.value, 'generator')
    frame = requestAnimationFrame(draw)
  })
  onBeforeUnmount(() => cancelAnimationFrame(frame))
</script>

<template>
  <canvas ref="canvas" aria-label="Preview of the generator skill check zones and needle speed" role="img" />
</template>

<style scoped>
canvas { display: block; width: 100%; aspect-ratio: 1; }
</style>
