<template>
    <nav v-if="$route.meta.showNav" class="navbar navbar-expand-lg bg-body-tertiary">
        <div class="container-fluid d-flex justify-content-between align-items-center">
      <!-- Logo -->
      <router-link to="/">
          <img src="../../assets/logo.png" class="mx-4" alt="">
        </router-link>
        <!-- Buscador centrado -->
        <form class="search-form mx-auto" style="width: 40%;" role="search">
            <input class="form-control ms-4 me-2" type="search" placeholder="Buscar" aria-label="Search">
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
            <li class="nav-item px-3">
                <router-link to="/login" class="nav-link active" aria-current="page">
                    <font-awesome-icon icon="fa-solid fa-user" class="me-2" style="color:#73c2fb" />Iniciar Sesión
                </router-link>
            </li>
            <li class="nav-item px-3">
                <router-link to="/cart" class="nav-link active" aria-current="page">
                    <font-awesome-icon icon="fa-solid fa-cart-shopping" class="me-2" style="color:#73c2fb;" />Cesta
                </router-link>
            </li>
        </ul>
    </div>
</div>
</nav>

</template>

<script>
export default {
  name: 'NavBarGeneral',
  props: {
    showNav: {
      type: Boolean,
      default: true
    }
  }
};
</script>

<style scoped>
.search-form{
  display: flex;
}

@media (max-width: 700px) {
  .search-form {
    display: none;
  }
}
</style>
