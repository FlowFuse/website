<script setup lang="ts">
// A static route beside the [...id].vue integration-node catch-all, like tulip-connector.vue.
// The copy lives in data/connector-pages/aveva-mes.ts; the layout in components/integrations/ConnectorPage.vue.
import page from '../../data/connector-pages/aveva-mes'
</script>

<template>
  <IntegrationsConnectorPage :page="page" />
</template>
