<template>
  <v-container fluid class="dashboard-container pa-6">
    <div class="dashboard-scroll">

      <div class="d-flex flex-row align-center justify-space-between mb-4">
        <h2 class="text-h5 mb-0">📊 Employees</h2>

        <v-btn color="primary" @click="dialog = true">
          Add Employee +
        </v-btn>
      </div>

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

      <v-dialog v-model="dialog" max-width="600">
        <v-card prepend-icon="mdi-account" title="Add Employee">
          <v-card-text>
            <v-row dense>
              <v-col cols="12" md="4" sm="6">
                <v-text-field label="First name*" required />
              </v-col>

              <v-col cols="12" md="4" sm="6">
                <v-text-field label="Middle name" />
              </v-col>

              <v-col cols="12" md="4" sm="6">
                <v-text-field label="Last name*" required />
              </v-col>

              <v-col cols="12" md="6" sm="6">
                <v-text-field label="Email*" required />
              </v-col>

              <v-col cols="12" md="6" sm="6">
                <v-text-field label="Password*" type="password" required />
              </v-col>

              <v-col cols="12" md="6" sm="6">
                <v-text-field label="Confirm Password*" type="password" required />
              </v-col>

              <v-col cols="12" sm="6">
                <v-select
                  :items="['0-17', '18-29', '30-54', '54+']"
                  label="Age*"
                  required
                />
              </v-col>

              <v-col cols="12" sm="6">
                <v-autocomplete
                  :items="['Skiing', 'Ice hockey', 'Soccer', 'Basketball', 'Reading', 'Coding']"
                  label="Interests"
                  multiple
                />
              </v-col>
            </v-row>

            <small class="text-caption text-medium-emphasis">
              *indicates required field
            </small>
          </v-card-text>

          <v-divider></v-divider>

          <v-card-actions>
            <v-spacer />
            <v-btn text="Close" variant="plain" @click="dialog = false" />
            <v-btn color="primary" text="Save" variant="tonal" @click="saveEmployee" />
          </v-card-actions>
        </v-card>
      </v-dialog>
    </div>
  </v-container>
</template>

<script setup>
import { ref } from "vue"

const dialog = ref(false)

const itemsPerPage = ref(10)
const headers = ref([
  { title: "Name", key: "name" },
  { title: "Email", key: "email" },
  { title: "Age", key: "age" }
])
const serverItems = ref([])
const totalItems = ref(0)
const loading = ref(false)
const search = ref("")

function loadItems() {
  //FETCH FUNTION HERESUU
}

function saveEmployee() {
  dialog.value = false
}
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
