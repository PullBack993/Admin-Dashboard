<script setup lang="ts">
import { RouterView, RouterLink } from 'vue-router'
import { useAppStore } from '@/stores/app'
import { Button } from '@/components/ui/button'
import { LayoutDashboard, Users, Settings, Menu, Moon, Sun } from 'lucide-vue-next'

const appStore = useAppStore()
</script>

<template>
  <div class="flex min-h-dvh bg-background">
    <!-- Sidebar -->
    <aside
      :class="[
        'fixed left-0 top-0 z-40 h-dvh border-r border-sidebar-border bg-sidebar transition-all duration-300',
        appStore.isSidebarOpen ? 'w-64' : 'w-16'
      ]"
    >
      <!-- Logo -->
      <div class="flex h-16 items-center justify-center border-b border-sidebar-border px-4">
        <h1
          v-if="appStore.isSidebarOpen"
          class="text-xl font-bold text-sidebar-primary"
        >
          Admin Panel
        </h1>
        <LayoutDashboard
          v-else
          class="h-6 w-6 text-sidebar-primary"
        />
      </div>

      <!-- Navigation -->
      <nav class="flex flex-col gap-1 p-3">
        <RouterLink
          to="/"
          class="flex items-center gap-3 rounded-lg px-3 py-2 text-sidebar-foreground transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
        >
          <LayoutDashboard class="h-5 w-5 shrink-0" />
          <span
            v-if="appStore.isSidebarOpen"
            class="truncate"
          >
            Dashboard
          </span>
        </RouterLink>

        <RouterLink
          to="/users"
          class="flex items-center gap-3 rounded-lg px-3 py-2 text-sidebar-foreground transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
        >
          <Users class="h-5 w-5 shrink-0" />
          <span
            v-if="appStore.isSidebarOpen"
            class="truncate"
          >
            Users
          </span>
        </RouterLink>

        <RouterLink
          to="/settings"
          class="flex items-center gap-3 rounded-lg px-3 py-2 text-sidebar-foreground transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
        >
          <Settings class="h-5 w-5 shrink-0" />
          <span
            v-if="appStore.isSidebarOpen"
            class="truncate"
          >
            Settings
          </span>
        </RouterLink>
      </nav>
    </aside>

    <!-- Main content -->
    <div
      :class="[
        'flex flex-1 flex-col transition-all duration-300',
        appStore.isSidebarOpen ? 'ml-64' : 'ml-16'
      ]"
    >
      <!-- Header -->
      <header class="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-background px-6">
        <Button
          variant="ghost"
          size="icon"
          @click="appStore.toggleSidebar"
        >
          <Menu class="h-5 w-5" />
        </Button>

        <Button
          variant="ghost"
          size="icon"
          @click="appStore.toggleDarkMode"
        >
          <Sun
            v-if="appStore.isDarkMode"
            class="h-5 w-5"
          />
          <Moon
            v-else
            class="h-5 w-5"
          />
        </Button>
      </header>

      <!-- Page content -->
      <main class="flex-1 p-6">
        <RouterView />
      </main>
    </div>
  </div>
</template>
