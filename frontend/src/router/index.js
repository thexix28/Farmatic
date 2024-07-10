// import Vue from 'vue';
import { createRouter, createWebHistory } from 'vue-router';
import HomeVista from '../views/HomeVista.vue';
import UsuarioLogin from '../components/autenticacion/UsuarioLogin.vue';
import UsuarioRegistro from '../components/autenticacion/UsuarioRegistro.vue';
import UsuarioVista from '../views/UsuarioVista.vue';




const routes =  [
  { path: '/', 
    component: HomeVista
    , meta: { showNav: true }
   },
    { path: '/login',
     component: UsuarioLogin,
     meta: { showNav: false }
     },
  { path: '/registro',
     component: UsuarioRegistro ,
      meta: { showNav: false }
    },
  {
    path: '/usuario',
    component: UsuarioVista,
    meta: { requiresAuth: true }
  }
];
const router = createRouter({
    history: createWebHistory(),
    routes
  });

export default router;
