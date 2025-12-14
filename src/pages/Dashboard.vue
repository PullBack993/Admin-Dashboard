<script setup lang="ts">
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Users, DollarSign, ShoppingCart, TrendingUp } from 'lucide-vue-next'

const stats = [
  {
    title: 'Total Users',
    value: '2,350',
    change: '+12.5%',
    icon: Users,
    trend: 'up'
  },
  {
    title: 'Revenue',
    value: '$45,231',
    change: '+20.1%',
    icon: DollarSign,
    trend: 'up'
  },
  {
    title: 'Orders',
    value: '1,234',
    change: '+8.2%',
    icon: ShoppingCart,
    trend: 'up'
  },
  {
    title: 'Growth',
    value: '23.5%',
    change: '+4.3%',
    icon: TrendingUp,
    trend: 'up'
  }
]
</script>

<template>
  <div class="space-y-6">
    <div>
      <h1 class="text-3xl font-bold tracking-tight">Dashboard</h1>
      <p class="text-muted-foreground">Welcome to your admin dashboard.</p>
    </div>

    <!-- Stats Grid -->
    <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card
        v-for="stat in stats"
        :key="stat.title"
      >
        <CardHeader class="flex flex-row items-center justify-between pb-2">
          <CardTitle class="text-sm font-medium">{{ stat.title }}</CardTitle>
          <component
            :is="stat.icon"
            class="h-4 w-4 text-muted-foreground"
          />
        </CardHeader>
        <CardContent>
          <div class="text-2xl font-bold">{{ stat.value }}</div>
          <Badge
            variant="secondary"
            class="mt-1"
          >
            {{ stat.change }}
          </Badge>
        </CardContent>
      </Card>
    </div>

    <!-- Recent Activity -->
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
        <CardDescription>Your latest transactions and updates.</CardDescription>
      </CardHeader>
      <CardContent>
        <div class="space-y-4">
          <div
            v-for="i in 5"
            :key="i"
            class="flex items-center gap-4 rounded-lg border border-border p-4"
          >
            <div class="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
              <Users class="h-5 w-5 text-primary" />
            </div>
            <div class="flex-1">
              <p class="text-sm font-medium">New user registered</p>
              <p class="text-xs text-muted-foreground">{{ i }} minutes ago</p>
            </div>
            <Badge variant="outline">New</Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  </div>
</template>
