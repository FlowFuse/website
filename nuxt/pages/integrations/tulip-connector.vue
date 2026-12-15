<script setup lang="ts">
// A static route beside the [...id].vue integration-node catch-all (as opcua.vue is), so
// /integrations/tulip-connector never falls into it.
// The copy lives in data/connector-pages/tulip.ts; the layout in components/integrations/ConnectorPage.vue.
import page from '../../data/connector-pages/tulip'
</script>

<template>
  <IntegrationsConnectorPage :page="page" />
</template>
