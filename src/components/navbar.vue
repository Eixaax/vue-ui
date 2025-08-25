<template>
    <v-navigation-drawer v-model="drawer" location="left" :width="240" app>
        <v-list>
            <v-list-item
            title="Dashboard"
            prepend-icon="mdi-view-dashboard"
            to="/dashboard"
            router
            />
            <v-list-item
            title="Processes"
            prepend-icon="mdi-cogs"
            to="/processes"
            router
            />
            <v-list-item
            title="Employees"
            prepend-icon="mdi-account-group"
            to="/employees"
            router
            />
        </v-list>
    </v-navigation-drawer>

    <!-- Toolbar -->
    <v-app-bar color="surface" app>
      <v-app-bar-nav-icon @click="drawer = !drawer" />
      <v-toolbar-title>My App</v-toolbar-title>
      <v-spacer />
      <v-btn variant="text" color="error">
        <v-icon start>mdi-exit-to-app</v-icon>
        Sign Out
      </v-btn>
    </v-app-bar>

    <!-- Main Content -->

</template>

<script setup>
import { ref } from "vue"
const drawer = ref(true)
</script>
