<script setup lang="ts">
import { ref } from 'vue'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Search, Plus, MoreHorizontal } from 'lucide-vue-next'

const searchQuery = ref('')

const users = [
  { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin', status: 'Active' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'User', status: 'Active' },
  { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: 'User', status: 'Inactive' },
  { id: 4, name: 'Alice Brown', email: 'alice@example.com', role: 'Moderator', status: 'Active' },
  { id: 5, name: 'Charlie Wilson', email: 'charlie@example.com', role: 'User', status: 'Pending' }
]
</script>

<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-3xl font-bold tracking-tight">Users</h1>
        <p class="text-muted-foreground">Manage your user accounts.</p>
      </div>
      <Button variant="add">
        <Plus class="h-4 w-4" />
        Add User
      </Button>
    </div>

    <Card>
      <CardHeader>
        <div class="flex items-center justify-between">
          <div>
            <CardTitle>All Users</CardTitle>
            <CardDescription>A list of all users in your application.</CardDescription>
          </div>
          <div class="relative w-64">
            <Search class="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              v-model="searchQuery"
              placeholder="Search users..."
              class="pl-9"
            />
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div class="overflow-x-auto">
          <table class="w-full">
            <thead>
              <tr class="border-b border-border">
                <th class="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Name</th>
                <th class="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Email</th>
                <th class="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Role</th>
                <th class="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Status</th>
                <th class="px-4 py-3 text-right text-sm font-medium text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="user in users"
                :key="user.id"
                class="border-b border-border transition-colors hover:bg-muted/50"
              >
                <td class="px-4 py-3 text-sm font-medium">{{ user.name }}</td>
                <td class="px-4 py-3 text-sm text-muted-foreground">{{ user.email }}</td>
                <td class="px-4 py-3 text-sm">
                  <Badge variant="outline">{{ user.role }}</Badge>
                </td>
                <td class="px-4 py-3 text-sm">
                  <Badge
                    :variant="user.status === 'Active' ? 'default' : user.status === 'Inactive' ? 'secondary' : 'outline'"
                  >
                    {{ user.status }}
                  </Badge>
                </td>
                <td class="px-4 py-3 text-right">
                  <Button
                    variant="ghost"
                    size="icon"
                  >
                    <MoreHorizontal class="h-4 w-4" />
                  </Button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  </div>
</template>
