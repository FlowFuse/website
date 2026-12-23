<script setup lang="ts">
// A static route beside the [...id].vue integration-node catch-all, like tulip-connector.vue.
// The copy lives in data/connector-pages/siemens-opcenter.ts; the layout in components/integrations/ConnectorPage.vue.
import page from '../../data/connector-pages/siemens-opcenter'
</script>

<template>
  <IntegrationsConnectorPage :page="page" />
</template>
