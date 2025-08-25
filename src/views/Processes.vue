<template>
  <v-container fluid class="dashboard-container pa-6">
    <div class="dashboard-scroll">
      <h2 class="text-h5 mb-6">📊 Dashboard</h2>

      <v-data-table-server
        v-model:items-per-page="itemsPerPage"
        :headers="headers"
        :items="serverItems"
        :items-length="totalItems"
        :loading="loading"
        :search="search"
        item-value="name"
        @update:options="loadItems"
      />
    </div>
  </v-container>
</template>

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