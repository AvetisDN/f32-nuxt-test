<template>
  <UApp>
    <div class="flex flex-col min-h-screen">
      <UHeader mode="slideover" class="bg-elevated">
        <template #title>
          <NuxtLink to="/" class="flex items-center gap-0.5">
            <Icon
              name="solar:bolt-bold-duotone"
              class="text-4xl text-primary"
            />
            <span class="text-2xl">bolt</span>
          </NuxtLink>
        </template>
        <UNavigationMenu :items="headerMenuItems" />
        <template #right>
          <UColorModeSelect />
        </template>
        <template #body>
          <UNavigationMenu
            :items="headerMenuItems"
            orientation="vertical"
            class="-mx-2.5"
          />
        </template>
      </UHeader>
      <UMain class="min-h-auto grow py-4 lg:py-6">
        <NuxtLayout>
          <NuxtPage />
        </NuxtLayout>
      </UMain>
      <UFooter class="bg-muted">
        <template #left>
          <p class="text-muted text-sm">
            Copyright © {{ new Date().getFullYear() }}
          </p>
        </template>
        <UNavigationMenu :items="footerMenuItems" variant="link" />
        <template #right>
          <UButton
            icon="i-simple-icons-discord"
            color="neutral"
            variant="ghost"
            to="https://go.nuxt.com/discord"
            target="_blank"
            aria-label="Discord"
          />
          <UButton
            icon="i-simple-icons-x"
            color="neutral"
            variant="ghost"
            to="https://go.nuxt.com/x"
            target="_blank"
            aria-label="X"
          />
          <UButton
            icon="i-simple-icons-github"
            color="neutral"
            variant="ghost"
            to="https://github.com/nuxt/nuxt"
            target="_blank"
            aria-label="GitHub"
          />
        </template>
      </UFooter>
    </div>
  </UApp>
</template>

<script setup lang="ts">
import type { NavigationMenuItem } from "@nuxt/ui";

const route = useRoute();

const headerMenuItems = computed<NavigationMenuItem[]>(() => [
  {
    label: "Home",
    to: "/",
    icon: "lucide:house",
    active: route.path === "/",
  },
  {
    label: "Blog",
    to: "/blog",
    icon: "lucide:book",
    active: route.path === "/about",
  },
]);

const footerMenuItems: NavigationMenuItem[] = [
  {
    label: "Figma Kit",
    to: "https://go.nuxt.com/figma-ui",
    target: "_blank",
  },
  {
    label: "Playground",
    to: "https://stackblitz.com/edit/nuxt-ui",
    target: "_blank",
  },
  {
    label: "Releases",
    to: "https://github.com/nuxt/ui/releases",
    target: "_blank",
  },
];
</script>
