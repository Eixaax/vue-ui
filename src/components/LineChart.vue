<template>
  <canvas ref="canvas"></canvas>
</template>

<script setup>
import { ref, onMounted } from "vue"
import { Chart, registerables } from "chart.js"
Chart.register(...registerables)

const canvas = ref(null)

onMounted(() => {
  new Chart(canvas.value, {
    type: "line",
    data: {
      labels: ["plane", "helicopter", "boat", "train", "car", "moto", "bicycle", "horse", "skateboard", "others"],
      datasets: [
        {
          label: "Dataset 1",
          borderColor: "#42a5f5",
          backgroundColor: "#42a5f580",
          fill: true,
          data: [100, 200, 150, 300, 250, 400, 320, 280, 180, 220],
        },
        {
          label: "Dataset 2",
          borderColor: "#66bb6a",
          backgroundColor: "#66bb6a80",
          fill: true,
          data: [120, 180, 220, 260, 300, 340, 360, 300, 240, 280],
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
    },
  })
})
</script>

<style scoped>
canvas {
  width: 100% !important;
  height: 300px !important;
}
</style>
