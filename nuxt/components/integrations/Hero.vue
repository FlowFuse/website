<script setup lang="ts">
</script>

<template>
    <header class="w-full">
        <div class="container m-auto md:max-w-6xl px-4 pt-16 pb-8 md:pt-24">
            <span class="text-xs font-semibold uppercase tracking-widest text-red-500">
                Certified Nodes — Adapters &amp; Connectors
            </span>
            <h1 class="mt-4 max-w-[16ch] text-4xl md:text-6xl font-medium leading-[1.04] text-gray-900">
                Industrial adapters and connectors, built for <span class="bg-gradient-to-r from-indigo-600 to-red-600 bg-clip-text text-transparent">production</span>.
            </h1>
            <p class="mt-5 max-w-2xl text-lg leading-relaxed text-gray-500">
                From OPC UA, Modbus, and MQTT adapters on the plant floor to the database, API, and cloud connectors running the rest of your stack — every one is certified and maintained by FlowFuse, split across two products:
                <strong class="font-semibold text-gray-700">Hub</strong> for IT, <strong class="font-semibold text-gray-700">Edge</strong> for OT.
            </p>
            <p class="mt-4 mb-0 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-gray-500">
                <span>Platform guides:</span>
                <NuxtLink to="/integrations/opcua/" class="text-indigo-600 hover:underline">OPC UA client and server</NuxtLink>
                <NuxtLink to="/integrations/tulip-connector/" class="text-indigo-600 hover:underline">Tulip connector</NuxtLink>
                <NuxtLink to="/integrations/opcenter-connect/" class="text-indigo-600 hover:underline">Opcenter beyond Opcenter Connect</NuxtLink>
                <NuxtLink to="/integrations/aveva-connect/" class="text-indigo-600 hover:underline">AVEVA MES beyond AVEVA Connect</NuxtLink>
                <NuxtLink to="/integrations/sap-production-connector/" class="text-indigo-600 hover:underline">SAP DM beyond the SAP Production Connector</NuxtLink>
                <NuxtLink to="/integrations/sap-connector/" class="text-indigo-600 hover:underline">SAP connector</NuxtLink>
                <NuxtLink to="/integrations/ignition-module/" class="text-indigo-600 hover:underline">Ignition beyond Ignition modules</NuxtLink>
            </p>
        </div>
    </header>
</template>
