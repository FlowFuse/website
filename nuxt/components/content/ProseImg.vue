<template>
    <NuxtImg v-bind="$attrs" :src="src" :alt="alt" :title="title" :class="{ 'cursor-zoom-in': zoomable }" @click="open" />
    <Teleport v-if="zoomable && isOpen" to="body">
        <div
            ref="overlay"
            class="fixed inset-0 z-[1000] flex cursor-zoom-out items-center justify-center bg-black/80 p-4 outline-none"
            role="dialog"
            aria-modal="true"
            :aria-label="alt || 'Enlarged image'"
            tabindex="-1"
            @click="close"
            @keydown.esc.stop="close"
        >
            <img :src="src" :alt="alt" class="max-h-full max-w-full object-contain">
        </div>
    </Teleport>
</template>

<script setup lang="ts">
import { isZoomable, shouldZoom } from '../../lib/image-zoom.mjs'

// Attributes are forwarded to the <img> by hand, because the template has two root nodes.
defineOptions({ inheritAttrs: false })

const props = defineProps<{
    src?: string
    alt?: string
    title?: string
}>()

const attrs = useAttrs()
const zoomable = computed(() => isZoomable(attrs))
const isOpen = ref(false)
const overlay = ref<HTMLElement | null>(null)

function open (event: MouseEvent) {
    if (!zoomable.value || !props.src || !shouldZoom(event.target)) return
    isOpen.value = true
}

function close () {
    isOpen.value = false
}

// The overlay is teleported to <body>, so focus it on open to make Escape reach it.
watch(isOpen, async (value) => {
    if (!value) return
    await nextTick()
    overlay.value?.focus()
})
</script>
