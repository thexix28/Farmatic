<template>
  <nav v-if="$route.meta.showNav" class="navbar navbar-expand-lg bg-body-tertiary">
    <div class="container-fluid d-flex justify-content-between align-items-center">
      <!-- Logo -->
      <router-link to="/">
        <img src="../../assets/logo.png" class="mx-4" alt="">
      </router-link>
      <!-- Buscador centrado -->
      <form class="search-form mx-auto" style="width: 40%;" @submit.prevent="handleSearch">
        <input class="form-control ms-4 me-2" type="search" v-model="query" placeholder="Buscar" aria-label="Search">
        <button class="btn btn-outline-primary px-3" type="submit">
          <font-awesome-icon icon="fa-solid fa-magnifying-glass" />
        </button>
      </form>
      <!-- Toggler -->
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
        <span class="navbar-toggler-icon"></span>
      </button>
      <!-- Elementos de la lista a la derecha -->
      <div class="collapse navbar-collapse justify-content-end" id="navbarSupportedContent">
        <ul class="navbar-nav mb-lg-0">
          <li class="nav-item px-3">
            <router-link to="/" class="nav-link active" aria-current="page">
              <font-awesome-icon icon="fa-solid fa-home" class="me-2" style="color: #73c2fb;" />Inicio
            </router-link>
          </li>
          <li class="nav-item px-3" v-if="isAdmin">
            <router-link to="/pedidos" class="nav-link active" aria-current="page">
              <font-awesome-icon icon="fa-solid fa-pen-to-square" class="me-2" style="color:#73c2fb" />Pedidos
            </router-link>
          </li>
          <li class="nav-item px-3" v-if="isAdmin">
            <router-link to="/nuevo-producto" class="nav-link active" aria-current="page">
              <font-awesome-icon icon="fa-solid fa-plus" class="me-2" style="color:#73c2fb" />Añadir Productos
            </router-link>
          </li>
          <li class="nav-item px-3">
            <router-link to="/cart" class="nav-link active" aria-current="page">
              <font-awesome-icon icon="fa-solid fa-cart-shopping" class="me-2" style="color:#73c2fb;" />Cesta
            </router-link>
          </li>
          <li class="nav-item px-3">
            <router-link v-if="!isAuthenticated" to="/login" class="nav-link active" aria-current="page">
              <font-awesome-icon icon="fa-solid fa-user" class="me-2" style="color:#73c2fb" />Iniciar Sesión
            </router-link>
            <button v-if="isAuthenticated" @click="handleLogout" class="btn nav-link active">
              <font-awesome-icon icon="fa-solid fa-right-from-bracket" style="color: #73c2fb;" class="me-2" />Cerrar Sesión
            </button>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';
import Swal from 'sweetalert2';

export default {
  name: 'NavBarGeneral',
  props: {
    showNav: {
      type: Boolean,
      default: true
    }
  },
  data() {
    return {
      query: '',
    };
  },
  computed: {
    ...mapGetters('autenticacion',['isAuthenticated']),
    isAdmin() {
      // Aquí puedes añadir la lógica para comprobar si el usuario es administrador.
      return true; // Cambia esto con la lógica real de comprobación
    }
  },
  methods: {
    ...mapActions('autenticacion',['logout']),
    handleSearch() {
      if (this.query.trim() !== '') {
        this.$router.push({ path: '/busqueda', query: { q: this.query } });
      }
    },
    handleLogout() {
      this.logout();
      Swal.fire({
        icon: 'success',
        title: 'Sesión cerrada',
        showConfirmButton: false,
        timer: 1500
      });
      this.$router.push('/');
    }
  }
};
</script>

<style scoped>
.search-form {
  display: flex;
}

@media (max-width: 700px) {
  .search-form {
    display: none;
  }
}
</style>
