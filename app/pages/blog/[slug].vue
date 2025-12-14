<template>
  <div>
    <h1></h1>
  </div>
</template>

<script lang="ts" setup>
const route = useRoute();

const { data: post } = await useAsyncData(route.path, () =>
  queryCollection("blog").where("path", "=", route.path).first()
);
</script>

<style></style>
