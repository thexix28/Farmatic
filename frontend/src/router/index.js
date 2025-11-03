// import Vue from 'vue';
import { createRouter, createWebHistory } from 'vue-router';
import HomeVista from '../views/HomeVista.vue';
import UsuarioLogin from '../components/autenticacion/UsuarioLogin.vue';
import UsuarioRegistro from '../components/autenticacion/UsuarioRegistro.vue';
import UsuarioVista from '../views/UsuarioVista.vue';
import DetalleProducto from '../components/productos/DetalleProducto.vue'
import BusquedaResultado from '../components/busqueda/BusquedaResultado.vue'
import PedidosVista from '../views/PedidosVista.vue'
import AnadirProducto from '../views/AnadirProducto.vue'
import Cart from '../views/CarroVista.vue'
import Store from '../store';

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
      path: '/producto/:pk_producto',
     name: 'DetalleProducto',
     component: DetalleProducto,
     meta: { showNav: true }
     },
    { path: '/busqueda',
     component: BusquedaResultado,
     meta: { showNav: true }
   },
  {
    path: '/usuario',
    component: UsuarioVista,
    meta: { requiresAuth: true }
  },
  {
    path: '/pedidos',
    name: 'PedidosVista',
    component: PedidosVista,
meta:{showNav:true,requiresAuth: true},
  },
  {
    path: '/nuevo-producto',
    name: 'AnadirProducto',
    component: AnadirProducto,
    meta:{showNav:true,requiresAdmin: true},
    
  },
  {
     path: '/cart',
      component: Cart ,
      meta: { showNav: true }
  }
];




const router = createRouter({
  history: createWebHistory(),
  routes
});


router.beforeEach((to, from, next) => {
  const isAuthenticated = Store.getters['autenticacion/isAuthenticated'];
  const isAdmin = Store.getters['autenticacion/isAdmin'];


  if (to.matched.some(record => record.meta.requiresAuth)) {
    if (!isAuthenticated) {
      return next('/'); 
    }
  }


  if (to.matched.some(record => record.meta.requiresAdmin)) {
    if (!isAuthenticated || !isAdmin) {
      return next('/'); 
    }
  }

  next();
});

export default router;
