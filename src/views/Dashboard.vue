<template>
  <v-container fluid class="dashboard-container pa-6">
    <div class="dashboard-scroll">
      <h2 class="text-h5 mb-6">📊 Dashboard</h2>

      <!-- Stats Row -->
      <v-row dense>
        <v-col cols="12" sm="6" md="3" v-for="card in stats" :key="card.title">
          <v-card class="pa-4" elevation="2">
            <div class="d-flex align-center justify-space-between">
              <div>
                <div class="text-subtitle-1 font-weight-medium">{{ card.title }}</div>
                <div class="text-h6 font-weight-bold">{{ card.value }}</div>
                <div
                  class="text-caption"
                  :class="card.growth > 0 ? 'text-success' : 'text-error'"
                >
                  {{ card.growth > 0 ? '+' : '' }}{{ card.growth }}%
                </div>
              </div>
              <v-icon size="32" color="primary">{{ card.icon }}</v-icon>
            </div>
          </v-card>
        </v-col>
      </v-row>

      <!-- Bottom Row -->
      <v-row class="mt-6" dense>
        <!-- Recent Activities as Table -->
        <v-col cols="12" md="8">
          <v-card class="pa-4">
            <h3 class="mb-4">Recent Activities</h3>
            <v-data-table
              :headers="activityHeaders"
              :items="activities"
              class="elevation-1"
              dense
            />
          </v-card>
        </v-col>

        <!-- Transactions -->
        <v-col cols="12" md="4">
          <v-card class="pa-4" elevation="2" height="400">
            <div class="text-subtitle-1 mb-2">Recent Transactions</div>
            <v-divider></v-divider>
            <v-list>
              <v-list-item v-for="(t, i) in transactions" :key="i">
                <v-list-item-title>{{ t.id }} - {{ t.user }}</v-list-item-title>
                <v-list-item-subtitle>{{ t.date }}</v-list-item-subtitle>
                <v-chip color="success" size="small">${{ t.amount }}</v-chip>
              </v-list-item>
            </v-list>
          </v-card>
        </v-col>
      </v-row>
    </div>
  </v-container>
</template>

<script setup>
import { ref } from "vue"

const stats = ref([
  { title: "SENT", value: "4", growth: 14, icon: "mdi-email" },
  { title: "RECEIVED", value: "2", growth: 21, icon: "mdi-cash" },
  { title: "TOTAL", value: "1", growth: 27, icon: "mdi-account-plus" },
  { title: "RETURNED", value: "3", growth: 43, icon: "mdi-chart-line" },
])

const transactions = ref([
  { id: "01e4dsa", user: "jhndoe", date: "2021-09-01", amount: 41.95 },
  { id: "0315dsaa", user: "jackdower", date: "2022-04-01", amount: 133.45 },
  { id: "01e4dsa", user: "aberdsny", date: "2021-09-01", amount: 41.95 },
  { id: "51034szv", user: "goodman", date: "2022-11-05", amount: 200.0 },
])

// Table headers for Recent Activities
const activityHeaders = [
  { title: "Process", key: "process" },
  { title: "Date", key: "date" },
  { title: "Time", key: "time" },
  { title: "Updated By", key: "updatedBy" },
]

const activities = ref([
  { process: "Payroll Update", date: "2025-08-25", time: "10:15 AM", updatedBy: "Admin" },
  { process: "Leave Approval", date: "2025-08-25", time: "09:45 AM", updatedBy: "Manager" },
  { process: "Timesheet Entry", date: "2025-08-24", time: "05:20 PM", updatedBy: "Staff" },
])
</script>

<style scoped>
.dashboard-container {
  height: 100%;
  display: flex;
  flex-direction: column;
}

.dashboard-scroll {
  flex: 1;
  overflow-y: auto;
  padding-bottom: 16px;
}
</style>
