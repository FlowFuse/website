<template>
    <NuxtImg
        ref="image"
        v-bind="$attrs"
        :src="src"
        :alt="alt"
        :title="title"
        :class="{ 'cursor-zoom-in': interactive }"
        :tabindex="interactive ? 0 : undefined"
        :role="interactive ? 'button' : undefined"
        @click="open"
        @keydown.enter.prevent="open"
        @keydown.space.prevent="open"
    />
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
            @keydown.enter.prevent="close"
            @keydown.space.prevent="close"
        >
            <img :src="fullSrc" :alt="alt" class="max-h-full max-w-full object-contain">
        </div>
    </Teleport>
</template>

<script setup lang="ts">
// Markdown images written as `![alt](src){data-zoomable}` open full size in an overlay when clicked.
// The template has two root nodes, so attributes are forwarded to the <img> by hand.
defineOptions({ inheritAttrs: false })

const props = defineProps<{
    src?: string
    alt?: string
    title?: string
}>()

const attrs = useAttrs()
// A bare `{data-zoomable}` arrives as `true` (or ''); `data-zoomable="false"` opts out.
const zoomable = computed(() => 'data-zoomable' in attrs && ![false, 'false', null, undefined].includes(attrs['data-zoomable'] as any))
const img = useImage()
// Resolve the path the same way <NuxtImg> does, but skip the image provider so the overlay shows the original file.
const fullSrc = computed(() => props.src ? img(props.src, {}, { provider: 'none' }) : undefined)
const image = ref<{ $el?: HTMLElement } | null>(null)
// An image inside a link keeps acting as the link, so it gets no zoom cursor and isn't focusable.
const inLink = ref(false)
onMounted(() => {
    inLink.value = !!image.value?.$el?.closest('a')
})
const interactive = computed(() => zoomable.value && !inLink.value)
const isOpen = ref(false)
const overlay = ref<HTMLElement | null>(null)

function open (event: Event) {
    if (!zoomable.value || !props.src) return
    // An image inside a link keeps acting as the link.
    if ((event.target as HTMLElement).closest('a')) return
    isOpen.value = true
}

function close () {
    isOpen.value = false
}

// The overlay is teleported to <body>, so focus it on open to make Escape reach it,
// and hand focus back to the image on close.
watch(isOpen, async (value) => {
    await nextTick()
    if (value) {
        overlay.value?.focus()
    } else {
        image.value?.$el?.focus()
    }
})
</script>
