<template>
  <NuxtLayout name="default">
    <template #header>
      <h1>learn nuxt</h1>
    </template>
    <template #default>
      <div>position ({{ x }}, {{ y }})</div>
      <!-- <h2>learn nuxt</h2> -->
      <!-- <NuxtWelcome /> -->
    </template>
    <template #footer>
      <footer ref="el">this footer</footer>
    </template>
  </NuxtLayout>
</template>
<script lang="ts" setup>
import {
  useTitle,
  useMouse,
  debounceFilter,
  onClickOutside,
} from "@vueuse/core";
import { ref } from "vue";

const el = ref();

function close() {
  console.log("closing");
}

onClickOutside(el, close);

const { x, y } = useMouse({ eventFilter: debounceFilter(100) });
const title = useTitle("Learn nuxt2");
</script>
