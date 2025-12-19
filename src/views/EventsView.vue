<template>
  <div class="events-container">
    <div class="events-header">
      <h1>Upcoming Sporting Events</h1>
      <p class="subtitle">Find and register for your next challenge</p>
    </div>

    <!-- Events Grid -->
    <div v-if="allEvents.length > 0" class="events-grid">
      <div
        v-for="event in allEvents"
        :key="event.eventId"
        :class="['event-card', event.registerOpen ? 'registration-open' : 'registration-closed']"
      >
        <div class="event-card-header">
          <div class="event-category">
            <span class="category-badge">{{ event.category }}</span>
            <span class="subcategory-badge">{{ event.subCategory }}</span>
          </div>
          <div :class="['registration-status', event.registerOpen ? 'open' : 'closed']">
            {{ event.registerOpen ? 'Registration Open' : 'Registration Closed' }}
          </div>
        </div>

        <div class="event-card-body">
          <h3 class="event-title">{{ event.eventName }}</h3>
          <div class="event-date">
            <span>{{ event.formattedDate }}</span>
          </div>
          <div class="event-id">
            <p>Event ID: {{ event.eventId }}</p>
          </div>
        </div>

        <div class="event-card-footer">
          <button
            :class="['action-button', event.registerOpen ? 'register-button' : 'details-button']"
            :disabled="!event.registerOpen"
          >
            {{ event.registerOpen ? 'Register Now' : 'Coming soon' }}
          </button>
        </div>
      </div>
    </div>

    <div v-else class="no-events">
      <h3>No events found</h3>
      <p>Try adjusting your filters to see more events.</p>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import jsonFile from '../assets/workout.json'

// Format date function
const formatDate = (dateString) => {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-UK', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

// Flatten all events into a single array with category/subcategory info
const allEvents = computed(() => {
  const eventsArray = []
  
  if (!jsonFile.events) return eventsArray
  
  // Iterate through the categories
  Object.keys(jsonFile.events).forEach((category) => {
    // Iterate through subcategories
    Object.keys(jsonFile.events[category]).forEach((subCategory) => {
      // Iterate through each specific event
      jsonFile.events[category][subCategory].forEach((event) => {
        eventsArray.push({
          // Spread operator, it pushes all properties from each specific event
          ...event,
          // Adds category and subcategory to each object
          category,
          subCategory,
          formattedDate: formatDate(event.date)
        })
      })
    })
  })
  
  return eventsArray
})
</script>

<style scoped>

.events-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

.events-header {
  text-align: center;
  margin-bottom: 40px;
}

.events-header h1 {
  font-size: 2.5rem;
  margin-bottom: 10px;
  color: #333;
}

.subtitle {
  font-size: 1.2rem;
  color: #666;
}

.events-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 30px;
  margin-top: 30px;
}

.event-card {
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  display: flex;
  flex-direction: column;
}

.event-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);
}

.registration-open {
  border-top: 4px solid #4CAF50;
}

.registration-closed {
  border-top: 4px solid #FF9800;
}

.event-card-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  padding: 20px 20px 10px 20px;
}

.event-category {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.category-badge,
.subcategory-badge {
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 600;
}

.category-badge {
  background-color: #E3F2FD;
  color: #1976D2;
}

.subcategory-badge {
  background-color: #F3E5F5;
  color: #7B1FA2;
}

.registration-status {
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 600;
}

.registration-status.open {
  background-color: #E8F5E9;
  color: #2E7D32;
}

.registration-status.closed {
  background-color: #FFF3E0;
  color: #EF6C00;
}

.event-card-body {
  padding: 0 20px 20px 20px;
  flex-grow: 1;
}

.event-title {
  font-size: 1.4rem;
  margin: 10px 0 15px 0;
  color: #333;
  line-height: 1.4;
}

.event-date {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #666;
  font-size: 0.95rem;
  margin-bottom: 10px;
}

.event-id {
  color: #888;
  font-size: 0.9rem;
}

.event-card-footer {
  padding: 20px;
  border-top: 1px solid #eee;
  background-color: #f9f9f9;
}

.action-button {
  width: 100%;
  padding: 12px 20px;
  border: none;
  border-radius: 6px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.register-button {
  background-color: #4CAF50;
  color: white;
}

.register-button:hover {
  background-color: #45a049;
}

.details-button {
  background-color: #FF9800;
  color: white;
  cursor: not-allowed;
}

.details-button:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.no-events {
  text-align: center;
  padding: 60px 20px;
  color: #666;
}

.no-events h3 {
  font-size: 1.8rem;
  margin-bottom: 10px;
  color: #333;
}

@media (max-width: 768px) {
  .events-grid {
    grid-template-columns: 1fr;
    gap: 20px;
  }
  
  .events-header h1 {
    font-size: 2rem;
  }
}
</style>