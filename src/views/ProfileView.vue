<template>
  <div class="charts-wrapper">
    <div v-if="!user">
      <h2>User not found</h2>
      <router-link to="/users">Back to Users</router-link>
    </div>

    <div v-else>
      <h2>Performance charts for {{ username }}</h2>

      <div class="charts" v-for="measurement in availableMeasurements" :key="measurement.key">
        <div class="chart" v-if="hasMeasurementData(measurement.key)">
          <h3>{{ measurement.title }} for {{ username }}</h3>
          <router-link to="/users">Back to Users</router-link>
          <MeasurementChart
            :data="getChartData(measurement.key)"
            :title="measurement.title"
            :measurement-type="measurement.key"
          />
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Value</th>
                <th>Unit</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="(record, index) in getChartData(measurement.key)"
                :key="index"
              >
                <td>{{ record.date }}</td>
                <td>{{ record.value }}</td>
                <td>{{ record.unit }}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div v-else>
          <p>
            No {{ measurement.title }} measurements available for
            {{ username }}.
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, computed, watch } from 'vue';
import { useRoute } from 'vue-router';
import jsonFile from '../assets/workout.json';
import MeasurementChart from '../components/charts/MeasurementChart.vue';

export default {
  name: 'ProfileView',
  components: {
    MeasurementChart,
  },
  setup() {
    const route = useRoute();

    // IMPORTANT: Keep as string since your JSON has userId as string
    const userId = computed(() => {
      return route.params.userId ? route.params.userId.toString() : null;
    });

    // Reactive user object
    const user = ref(null);
    const loading = ref(true);

    // Find user when userId changes
    const findUser = () => {
      if (!userId.value) {
        user.value = null;
        loading.value = false;
        return;
      }

      console.log('Looking for user with ID (as string):', userId.value);
      console.log('Available users:', jsonFile.users);

      // Compare as strings to match your JSON
      const foundUser = jsonFile.users.find((u) => {
        return u.userId.toString() === userId.value;
      });

      user.value = foundUser || null;
      loading.value = false;

      if (!foundUser) {
        console.error(`User with ID ${userId.value} not found`);
        console.log(
          'Available IDs:',
          jsonFile.users.map((u) => ({ id: u.userId, type: typeof u.userId }))
        );
      } else {
        console.log('Found user:', foundUser);
      }
    };

    // Watch for route changes
    watch(
      () => route.params.userId,
      () => {
        loading.value = true;
        findUser();
      },
      { immediate: true }
    );

    // Computed properties
    const username = computed(() => {
      return user.value ? user.value.profile.username : 'Unknown User';
    });

    // Function to create chart data for any measurement type
    const getChartData = (measurementType) => {
      if (!user.value || !user.value.measurements) return [];

      const measurementData = user.value.measurements[measurementType] || [];

      if (!measurementData.length) {
        console.log(`No data found for ${measurementType}`);
        return [];
      }

      return measurementData.map((record) => ({
        date: record.measuredAt,
        value: parseFloat(record.weight),
        unit: record.unit,
      }));
    };

    // Check if measurement has data
    const hasMeasurementData = (measurementType) => {
      const data = getChartData(measurementType);
      return data && data.length > 0;
    };

    // List of all available measurements
    const availableMeasurements = [
      { key: 'bodyWeight', title: 'Body Weight' },
      { key: 'backSquatPB', title: 'Back Squat PB' },
      { key: 'powerCleanPB', title: 'Power Clean PB' },
    ];

    return {
      user,
      loading,
      username,
      getChartData,
      hasMeasurementData,
      availableMeasurements,
    };
  },
};
</script>

<style scoped>
.charts-wrapped {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
}
.chart{
  margin-bottom: 100px;
}
table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 20px;
}
</style>
