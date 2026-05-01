<script setup>
import { computed } from 'vue'

const props = defineProps({
  userId: {
    type: [Number, String, null],
    default: null,
  },
  size: {
    type: Number,
    default: 32,
  },
  alt: {
    type: String,
    default: '',
  },
})

const AVATAR_NAMESPACE = 'docsreader-avatar:v1'

// FNV-1a 64-bit. Deterministic per input, synchronous, ~5 lines.
// Produces an opaque 16-char hex string so the raw user id never
// reaches DiceBear (or any network observer) in a recognizable form.
function avatarSeed(userId) {
  if (userId === null || userId === undefined) return 'unknown'
  const input = `${AVATAR_NAMESPACE}:${userId}`
  let hash = 0xcbf29ce484222325n
  const prime = 0x100000001b3n
  const mask = 0xffffffffffffffffn
  for (let i = 0; i < input.length; i++) {
    hash ^= BigInt(input.charCodeAt(i))
    hash = (hash * prime) & mask
  }
  return hash.toString(16).padStart(16, '0')
}

const seed = computed(() => avatarSeed(props.userId))
const src = computed(
  () => `https://api.dicebear.com/9.x/identicon/svg?seed=${seed.value}`
)
</script>

<template>
  <img
    :src="src"
    :width="size"
    :height="size"
    :alt="alt"
    class="rounded-full bg-neutral-100 ring-1 ring-neutral-200 shrink-0"
    loading="lazy"
    decoding="async"
  />
</template>
