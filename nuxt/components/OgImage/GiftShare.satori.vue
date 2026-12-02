<script setup lang="ts">
// The preview card for the Gift of the Fix on LinkedIn, Facebook and X: a Christmas card
// with the present in the industry's wrapping and the use case's ribbon. Rendered once per
// industry and use case at build time (pages/gift/[industry]/[useCase].vue); with no props
// it is the card for /gift-of-the-fix/ itself.
withDefaults(defineProps<{
  industry?: string
  solution?: string
  base?: string
  ribbon?: string
}>(), { industry: '', solution: '', base: '#A3121F', ribbon: '#E3B54F' })
</script>

<template>
  <div style="display:flex;width:100%;height:100%;background:#0E2A1C;padding:28px;box-sizing:border-box;">
    <div style="display:flex;width:100%;height:100%;background:#FBF6EC;border:6px solid #C9A13B;border-radius:10px;padding:56px 64px;box-sizing:border-box;align-items:center;">
      <!-- The open present, coins heaped over the rim -->
      <div style="display:flex;position:relative;width:340px;height:380px;margin-right:56px;">
        <div style="display:flex;position:absolute;left:0;top:30px;width:340px;height:260px;border-radius:50%;background:radial-gradient(circle, rgba(255,226,140,0.9) 0%, rgba(255,226,140,0) 70%);" />
        <div style="display:flex;position:absolute;left:66px;top:128px;width:52px;height:30px;border-radius:50%;background:#E0A82E;border:3px solid #B98420;" />
        <div style="display:flex;position:absolute;left:112px;top:112px;width:52px;height:30px;border-radius:50%;background:#F2C649;border:3px solid #B98420;" />
        <div style="display:flex;position:absolute;left:158px;top:104px;width:52px;height:30px;border-radius:50%;background:#F7D772;border:3px solid #B98420;" />
        <div style="display:flex;position:absolute;left:204px;top:116px;width:52px;height:30px;border-radius:50%;background:#F2C649;border:3px solid #B98420;" />
        <div style="display:flex;position:absolute;left:44px;top:132px;width:52px;height:30px;border-radius:50%;background:#F2C649;border:3px solid #B98420;" />
        <div style="display:flex;position:absolute;left:244px;top:130px;width:52px;height:30px;border-radius:50%;background:#E0A82E;border:3px solid #B98420;" />
        <div style="display:flex;position:absolute;left:90px;top:94px;width:52px;height:30px;border-radius:50%;background:#FFE9A3;border:3px solid #B98420;" />
        <div style="display:flex;position:absolute;left:182px;top:90px;width:52px;height:30px;border-radius:50%;background:#E0A82E;border:3px solid #B98420;" />
        <div style="display:flex;position:absolute;left:136px;top:70px;width:52px;height:30px;border-radius:50%;background:#FFF1BC;border:3px solid #B98420;" />
        <div :style="`display:flex;position:absolute;left:40px;top:150px;width:260px;height:210px;background:${base};`" />
        <div style="display:flex;position:absolute;left:40px;top:150px;width:260px;height:14px;background:rgba(0,0,0,0.22);" />
        <div :style="`display:flex;position:absolute;left:154px;top:150px;width:32px;height:210px;background:${ribbon};`" />
        <div :style="`display:flex;position:absolute;left:206px;top:84px;width:170px;height:38px;background:${base};transform:rotate(32deg);`" />
      </div>

      <div style="display:flex;flex-direction:column;flex:1;">
        <div style="display:flex;font-size:22px;font-weight:700;letter-spacing:3px;color:#A3121F;">SEASON'S GREETINGS FROM FLOWFUSE</div>
        <div style="display:flex;font-size:62px;font-weight:800;color:#2A1A10;line-height:1.05;margin-top:14px;white-space:nowrap;">The Gift of the Fix</div>
        <div v-if="solution" style="display:flex;flex-direction:column;margin-top:26px;">
          <div style="display:flex;font-size:34px;font-weight:700;color:#1F4D33;">{{ solution }}</div>
          <div style="display:flex;font-size:30px;color:#6B5A4A;margin-top:6px;">for {{ industry }}</div>
        </div>
        <div v-else style="display:flex;font-size:32px;color:#6B5A4A;margin-top:26px;line-height:1.3;">A present wrapped with your own numbers.</div>
        <div style="display:flex;font-size:26px;font-weight:700;color:#A3121F;margin-top:34px;">Unwrap what it's worth to you at flowfuse.com</div>
      </div>
    </div>
  </div>
</template>
