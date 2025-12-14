<script setup lang="ts">
import { ref } from 'vue'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useAppStore } from '@/stores/app'

const appStore = useAppStore()

const siteName = ref('Admin Dashboard')
const siteDescription = ref('A modern admin dashboard built with Vue 3')
const adminEmail = ref('admin@example.com')
</script>

<template>
  <div class="space-y-6">
    <div>
      <h1 class="text-3xl font-bold tracking-tight">Settings</h1>
      <p class="text-muted-foreground">Manage your application settings.</p>
    </div>

    <div class="grid gap-6">
      <!-- General Settings -->
      <Card>
        <CardHeader>
          <CardTitle>General Settings</CardTitle>
          <CardDescription>Configure your application's general settings.</CardDescription>
        </CardHeader>
        <CardContent class="space-y-4">
          <div class="space-y-2">
            <Label for="siteName">Site Name</Label>
            <Input
              id="siteName"
              v-model="siteName"
              placeholder="Enter site name"
            />
          </div>
          <div class="space-y-2">
            <Label for="siteDescription">Site Description</Label>
            <Input
              id="siteDescription"
              v-model="siteDescription"
              placeholder="Enter site description"
            />
          </div>
          <div class="space-y-2">
            <Label for="adminEmail">Admin Email</Label>
            <Input
              id="adminEmail"
              v-model="adminEmail"
              type="email"
              placeholder="Enter admin email"
            />
          </div>
          <Button>Save Changes</Button>
        </CardContent>
      </Card>

      <!-- Appearance Settings -->
      <Card>
        <CardHeader>
          <CardTitle>Appearance</CardTitle>
          <CardDescription>Customize the look and feel of your dashboard.</CardDescription>
        </CardHeader>
        <CardContent class="space-y-4">
          <div class="flex items-center justify-between rounded-lg border border-border p-4">
            <div>
              <p class="font-medium">Dark Mode</p>
              <p class="text-sm text-muted-foreground">Toggle dark mode for the dashboard.</p>
            </div>
            <Button
              :variant="appStore.isDarkMode ? 'default' : 'outline'"
              @click="appStore.toggleDarkMode"
            >
              {{ appStore.isDarkMode ? 'Enabled' : 'Disabled' }}
            </Button>
          </div>
          <div class="flex items-center justify-between rounded-lg border border-border p-4">
            <div>
              <p class="font-medium">Compact Sidebar</p>
              <p class="text-sm text-muted-foreground">Use a compact sidebar layout.</p>
            </div>
            <Button
              :variant="!appStore.isSidebarOpen ? 'default' : 'outline'"
              @click="appStore.toggleSidebar"
            >
              {{ !appStore.isSidebarOpen ? 'Enabled' : 'Disabled' }}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  </div>
</template>
