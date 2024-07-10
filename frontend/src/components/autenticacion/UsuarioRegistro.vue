<template>
  <div class="container mt-4">
    <div class="row justify-content-center d-flex">
      <div class="col-md-4">
        <router-link to="/"><img src="../../../public/logo.jpg" class="mx-auto d-block img-fluid mb-3" alt=""></router-link>
        <form class="border light-subtle rounded p-3" @submit.prevent="handleSubmit">
          <legend>Crear Cuenta</legend>
          <div class="form-group mt-3">
            <font-awesome-icon icon="fa-solid fa-user" class="px-2"/>
            <label class="mb-1" for="username">Nombre</label>
            <input v-model="username" type="text" required class="form-control" id="username" placeholder="Ingrese su nombre">
          </div>
          <div class="form-group mt-3">
            <font-awesome-icon icon="fa-solid fa-user" class="px-2"/>
            <label class="mb-1" for="username">Apellido</label>
            <input v-model="username" type="text" required class="form-control" id="username" placeholder="Ingrese su apellido">
          </div>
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
         <p>¿Ya tiene cuenta? <router-link to="/login">Iniciar Sesión</router-link> </p>
          </div>
          <button type="submit" class="btn form-control mt-3 btn-primary">Crear Cuenta</button>
        </form>
      </div>
    </div>
  </div>
</template>
  
  <script>
  import { mapActions } from 'vuex';
  
  export default {
    data() {
      return {
        email: '',
        password: ''
      };
    },
    methods: {
      ...mapActions(['register']),
      register() {
        this.register({ email: this.email, password: this.password })
          .then(() => this.$router.push('/login'))
          .catch(err => alert('Registration failed', err));
      }
    }
  };
  </script>
  