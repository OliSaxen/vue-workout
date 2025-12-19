<script setup>
import { RouterLink, RouterView } from 'vue-router';
import HelloWorld from './components/HelloWorld.vue';
</script>

<template>
  <div class="wrapper">
    <header>
      <img
        alt="Vue logo"
        class="logo"
        src="@/assets/logo.svg"
        width="125"
        height="125"
      />

      <HelloWorld msg="Vue Workout" />

      <nav>
        <RouterLink to="/">Users</RouterLink>
        <RouterLink to="/profile/:userId"></RouterLink>
        <RouterLink to="/events">Events</RouterLink>
      </nav>
    </header>

    <RouterView />
  </div>
</template>

<style scoped>
.wrapper {
  display: grid;
  align-items: center;
  text-align: center;
  width: 100%;
}




nav a.router-link-exact-active:hover {
  background-color: transparent;
}

nav a {
  display: inline-block;
  padding: 0 1rem;
  border-left: 1px solid var(--color-border);
}



@media (min-width: 1400px) {
.wrapper{
  width: 100%;
}
}
</style>
