<template>
  <div>
    <UBlogPosts>
      <UBlogPost
        v-for="blogPost in blogPosts"
        v-bind="blogPost"
        :to="blogPost.path"
      />
    </UBlogPosts>
  </div>
</template>

<script lang="ts" setup>
const { data: posts } = await useAsyncData("blog", () =>
  queryCollection("blog").order("date", "DESC").all()
);

const blogPosts = ref(
  (posts.value || []).map((item) => ({
    title: item.title,
    description: item.description,
    date: item.date,
    image: item.meta.image as string,
    path: item.path,
  }))
);
</script>

<style></style>
