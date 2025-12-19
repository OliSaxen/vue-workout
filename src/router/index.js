import { createRouter, createWebHistory } from 'vue-router';
import UsersView from '../views/UsersView.vue';
import EventsView from '../views/EventsView.vue';
import ProfileView from '../views/ProfileView.vue';

const router = createRouter({
  history: createWebHistory('/vue-workout/'),
  routes: [
    {
      path: '/',
      name: 'users',
      component: UsersView,
    },
    {
      path: '/users',
      name: 'users2',
      component: UsersView,
    },
    {
      path: '/events',
      name: 'events',
      component: EventsView,
    },
    {
      path: '/profile/:userId',
      name: 'profile',
      component: ProfileView,
      props: true,
    },
  ],
});

export default router;
