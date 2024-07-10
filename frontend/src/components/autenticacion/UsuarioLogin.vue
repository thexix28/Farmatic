<template>
  <div class="container mt-4">
    <div class="row justify-content-center">
      <div class="col-md-4">
        <router-link to="/"><img src="../../../public/logo.jpg" class="mx-auto d-block img-fluid mb-3" alt=""></router-link>
        <form class="border light-subtle rounded p-3" @submit.prevent="handleSubmit">
          <legend>Iniciar Sesión</legend>
          <div class="form-group mt-3">
            <font-awesome-icon icon="fa-solid fa-envelope" class="px-2"/>
            <label class="mb-1" for="username">Correo Electrónico</label>
            <input v-model="username" type="email" required class="form-control" id="username" placeholder="Ingrese su correo">
          </div>
          <div class="form-group mt-3">
            <font-awesome-icon icon="fa-solid fa-lock" class="px-2" />
            <label class="mb-1" for="password">Contraseña</label>
            <input v-model="password" required  type="password" class="form-control" id="password" placeholder="Ingrese su contraseña">
          </div>
          <div class="form-group mt-4">
         <p>¿No tienes cuenta? <router-link to="/registro">Registrate</router-link> </p>
         <p>¿Olvidaste la contreseña? <router-link to="./UsuarioRegistro.vue">Reestablecer</router-link> </p>
          </div>
          <button type="submit" class="btn form-control mt-3 btn-primary">Iniciar Sesión</button>
        </form>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      username: '',
      password: ''
    };
  },
  methods: {
    handleSubmit() {
      // Lógica para manejar el inicio de sesión
      console.log('Iniciar sesión con:', this.username, this.password);
      // Puedes agregar aquí la lógica para autenticar al usuario usando Vuex o axios
    }
  }
};
</script>

<style>
/* Estilos específicos para el componente de login si es necesario */
</style>
