<template>
  <div>
    <div v-if="!data || data.length === 0" class="no-data">
      <p>No data available for chart.</p>
    </div>
    
    <div 
      v-else 
      ref="chartContainer"
      class="chart-container" 
      :style="{ width: '100%', height: '400px', marginBottom: '30px' }"
    >
      <canvas ref="chartCanvas"></canvas>
    </div>
  </div>
</template>

<script>
import { ref, onMounted, onUnmounted, watch, nextTick } from 'vue'
import Chart from 'chart.js/auto'

export default {
  name: 'MeasurementChart',
  props: {
    data: {
      type: Array,
      required: true
    },
    title: {
      type: String,
      required: true
    },
    measurementType: {
      type: String,
      required: true
    }
  },
  setup(props) {
    const chartCanvas = ref(null)
    const chartContainer = ref(null)
    let chartInstance = null
    let resizeObserver = null
    let resizeTimeout = null

    // Helper function for colors
    const getColorForMeasurement = (type) => {
      const colors = {
        bodyWeight: 'rgb(54, 162, 235)',
        backSquatPB: 'rgb(255, 99, 132)',
        powerCleanPB: 'rgb(75, 192, 192)',
        benchPressPB: 'rgb(255, 159, 64)',
        deadliftPB: 'rgb(153, 102, 255)'
      }
      return colors[type] || 'rgb(54, 162, 235)'
    }

    // Helper for background color with transparency
    const getBackgroundColor = (type) => {
      const colors = {
        bodyWeight: 'rgba(54, 162, 235, 0.1)',
        backSquatPB: 'rgba(255, 99, 132, 0.1)',
        powerCleanPB: 'rgba(75, 192, 192, 0.1)',
        benchPressPB: 'rgba(255, 159, 64, 0.1)',
        deadliftPB: 'rgba(153, 102, 255, 0.1)'
      }
      return colors[type] || 'rgba(54, 162, 235, 0.1)'
    }

    const createChart = () => {
      if (!chartCanvas.value || props.data.length === 0) {
        console.log('Cannot create chart: no canvas or data')
        return
      }

      // Get unit from first data point
      const unit = props.data[0]?.unit || ''

      // Format data for Chart.js
      const chartData = {
        labels: props.data.map(item => item.date),
        datasets: [
          {
            label: `${props.title} (${unit})`,
            data: props.data.map(item => item.value),
            borderColor: getColorForMeasurement(props.measurementType),
            backgroundColor: getBackgroundColor(props.measurementType),
            borderWidth: 3,
            pointRadius: 6,
            pointHoverRadius: 10,
            fill: true,
            tension: 0.3 // Smooth curve
          }
        ]
      }

      const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'top'
          },
          title: {
            display: true,
            text: props.title,
            font: {
              size: 16,
              weight: 'bold'
            }
          },
          tooltip: {
            mode: 'index',
            intersect: false,
            callbacks: {
              label: function(context) {
                return `${context.dataset.label}: ${context.parsed.y} ${unit}`
              }
            }
          }
        },
        scales: {
          x: {
            title: {
              display: true,
              text: 'Date',
              font: {
                size: 14,
                weight: 'bold'
              }
            },
            grid: {
              display: false
            }
          },
          y: {
            title: {
              display: true,
              text: `Value (${unit})`,
              font: {
                size: 14,
                weight: 'bold'
              }
            },
            beginAtZero: false,
            grid: {
              color: 'rgba(0,0,0,0.05)'
            }
          }
        },
        interaction: {
          intersect: false,
          mode: 'nearest'
        }
      }

      // Destroy existing chart if it exists
      if (chartInstance) {
        chartInstance.destroy()
      }

      // Create new chart
      chartInstance = new Chart(chartCanvas.value, {
        type: 'line',
        data: chartData,
        options: options
      })
    }

    const handleResize = () => {
      // Debounce resize events to prevent excessive updates
      clearTimeout(resizeTimeout)
      resizeTimeout = setTimeout(() => {
        if (chartInstance) {
          chartInstance.resize()
          chartInstance.update('none') // Update without animation
        }
      }, 150)
    }

    // Set up resize observer
    const setupResizeObserver = () => {
      if (resizeObserver) {
        resizeObserver.disconnect()
      }

      if (chartContainer.value) {
        resizeObserver = new ResizeObserver(handleResize)
        resizeObserver.observe(chartContainer.value)
      }
    }

    // Also listen to window resize
    const setupWindowResizeListener = () => {
      window.addEventListener('resize', handleResize)
    }

    const cleanupResizeObserver = () => {
      if (resizeObserver) {
        resizeObserver.disconnect()
        resizeObserver = null
      }
      window.removeEventListener('resize', handleResize)
      clearTimeout(resizeTimeout)
    }

    // Watch for changes in data
    watch(() => props.data, (newData) => {
      if (newData && newData.length > 0) {
        nextTick(() => {
          createChart()
          setupResizeObserver()
        })
      }
    }, { deep: true })

    // Initialize chart when component mounts
    onMounted(() => {
      if (props.data && props.data.length > 0) {
        nextTick(() => {
          createChart()
          setupResizeObserver()
          setupWindowResizeListener()
        })
      }
    })

    // Clean up chart when component unmounts
    onUnmounted(() => {
      cleanupResizeObserver()
      if (chartInstance) {
        chartInstance.destroy()
      }
    })

    return {
      chartCanvas,
      chartContainer
    }
  }
}
</script>

<style scoped>
.no-data {
  text-align: center;
  padding: 20px;
  color: #666;
}

.chart-container {
  position: relative;
  min-height: 400px; /* Ensure minimum height */
}

canvas {
  display: block;
  width: 100% !important;
  height: 100% !important;
}
</style>