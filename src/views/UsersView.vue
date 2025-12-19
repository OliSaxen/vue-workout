<template>
  <main>
    <h2>here will the users be displayed</h2>
    <div v-if="users && users.length > 0">
      <router-link
        v-for="user in users"
        :key="user.userId"
        :to="'/profile/' + user.userId"
        
      >
        <div>{{ user.profile.firstName }} {{ user.profile.lastName }}</div>
      </router-link>
    </div>
    <div v-else>
      <p>No users found</p>
    </div>
  </main>
</template>

<script>
import jsonFile from '../assets/workout.json';
export default {
  name: 'UsersView',
  data() {
    return {
      users: jsonFile.users,
    };
  },
};
</script>
