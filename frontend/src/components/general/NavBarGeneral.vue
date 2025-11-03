<template>
  <nav v-if="$route.meta.showNav" class="navbar navbar-expand-lg bg-body-tertiary">
    <div class="container-fluid d-flex justify-content-between align-items-center">
      <router-link to="/">
        <img src="../../assets/logo.png" class="mx-4" alt="">
      </router-link>
      <form class="search-form mx-auto" style="width: 40%;" @submit.prevent="handleSearch">
        <input class="form-control ms-4 me-2" type="search" v-model="query" placeholder="Buscar" aria-label="Search">
        <button class="btn btn-outline-primary px-3" type="submit">
          <font-awesome-icon icon="fa-solid fa-magnifying-glass" />
        </button>
      </form>
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse justify-content-end" id="navbarSupportedContent">
        <ul class="navbar-nav mb-lg-0">
          <li class="nav-item px-3">
            <router-link to="/" class="nav-link active" aria-current="page">
              <font-awesome-icon icon="fa-solid fa-home" class="me-2" style="color: #73c2fb;" />Inicio
            </router-link>
          </li>
          <li class="nav-item px-3" v-if="isAuthenticated && isAdmin">
            <router-link to="/nuevo-producto" class="nav-link active" aria-current="page">
              <font-awesome-icon icon="fa-solid fa-plus" class="me-2" style="color:#73c2fb" />Añadir Productos
            </router-link>
          </li>
          <li class="nav-item px-3">
            <router-link to="/cart" class="nav-link active" aria-current="page">
              <font-awesome-icon icon="fa-solid fa-cart-shopping" class="me-2" style="color:#73c2fb;" />Cesta
            </router-link>
          </li>
          <li class="nav-item dropdown px-3" v-if="isAuthenticated">
            <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
              <font-awesome-icon icon="fa-solid fa-user" class="me-2" style="color:#73c2fb" />Hola,
              {{ userName }}
            </a>
            <ul class="dropdown-menu">
              <li>
                <router-link to="/pedidos" class="dropdown-item">
                  <font-awesome-icon icon="fa-solid fa-pen-to-square" class="me-2" style="color:#73c2fb" />Pedidos
                </router-link>
              </li>
              <li><hr class="dropdown-divider"></li>
              <li>
                <button @click="handleLogout" class="dropdown-item">
                  <font-awesome-icon icon="fa-solid fa-right-from-bracket" class="me-2" style="color:#73c2fb" />Cerrar Sesión
                </button>
              </li>
            </ul>
          </li>
          <li class="nav-item px-3" v-if="!isAuthenticated">
            <router-link to="/login" class="nav-link active" aria-current="page">
              <font-awesome-icon icon="fa-solid fa-user" class="me-2" style="color:#73c2fb" />Iniciar Sesión
            </router-link>
          </li>
        </ul>
      </div>
    </div>
    <!-- Componente de notificación -->
    <div v-if="notification.message" :class="['notification', notification.type]">
      <p>{{ notification.message }}</p>
    </div>
  </nav>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';

export default {
  name: 'NavBarGeneral',
  data() {
    return {
      query: '',
      notification: {
        type: '',
        message: ''
      }
    };
  },
  computed: {
    ...mapGetters('autenticacion', ['isAuthenticated', 'isAdmin', 'getUser']),
    userName() {
      return this.getUser ? this.getUser.nombre : '';
    }
  },
  methods: {
    ...mapActions('autenticacion', ['logout']),
    handleSearch() {
      if (this.query.trim() !== '') {
        this.$router.push({ path: '/busqueda', query: { q: this.query } });
      }
    },
    handleLogout() {
      this.logout().then(() => {
        this.notification = {
          type: 'success',
          message: 'Sesión cerrada exitosamente.'
        };
        setTimeout(() => {
          this.notification.message = ''; // Limpiar la notificación
          this.$router.push('/');
        }, 1500);
      }).catch(() => {
        this.notification = {
          type: 'error',
          message: 'Error al cerrar sesión. Inténtelo de nuevo.'
        };
        // Ocultar la notificación después de 3 segundos
        setTimeout(() => {
          this.notification.message = '';
        }, 3000);
      });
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

.notification {
  padding: 15px;
  border-radius: 5px;
  color: white;
  position: fixed;
  bottom: 10px;
  right: 10px;
  z-index: 1050;
}
.notification.success {
  background-color: #28a745;
}
.notification.error {
  background-color: #dc3545;
}
</style>
