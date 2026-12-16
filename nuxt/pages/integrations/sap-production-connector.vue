<script setup lang="ts">
// A static route beside the [...id].vue integration-node catch-all, like tulip-connector.vue.
// The copy lives in data/connector-pages/sap-digital-manufacturing.ts; the layout in components/integrations/ConnectorPage.vue.
import page from '../../data/connector-pages/sap-digital-manufacturing'
</script>

<template>
  <IntegrationsConnectorPage :page="page" />
</template>
