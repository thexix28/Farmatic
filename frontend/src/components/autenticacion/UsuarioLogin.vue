<template>
  <div class="container mt-4">
    <div class="row justify-content-center">
      <div class="col-md-4">
        <router-link to="/"><img src="../../../public/logo.jpg" class="mx-auto d-block img-fluid mb-3" alt=""></router-link>
        <form class="border light-subtle rounded p-3" @submit.prevent="handleSubmit">
          <legend>Iniciar Sesión</legend>
          <div class="form-group mt-3">
            <font-awesome-icon icon="fa-solid fa-envelope" class="px-2"/>
            <label class="mb-1" for="correo">Correo Electrónico</label>
            <input v-model="correo" type="email" required class="form-control" id="correo" placeholder="Ingrese su correo">
          </div>
          <div class="form-group mt-3">
            <font-awesome-icon icon="fa-solid fa-lock" class="px-2" />
            <label class="mb-1" for="clave">Contraseña</label>
            <input v-model="clave" required type="password" class="form-control" id="clave" placeholder="Ingrese su contraseña">
          </div>
          <div class="form-group mt-4">
            <p>¿No tienes cuenta? <router-link to="/registro">Registrate</router-link> </p>
          </div>
          <button type="submit" class="btn form-control mt-3 btn-primary">Iniciar Sesión</button>
        </form>
      </div>
    </div>
  </div>
</template>

<script>
import { mapActions } from 'vuex';
import Swal from 'sweetalert2';

export default {
  data() {
    return {
      correo: '',
      clave: ''
    };
  },
  methods: {
    ...mapActions('autenticacion',['login']),
    async handleSubmit() {
      try {
        await this.login({ correo: this.correo, clave: this.clave });
        console.log(this.correo, this.clave)
        Swal.fire({
          icon: 'success',
          title: 'Inicio de sesión exitoso',
          showConfirmButton: false,
          timer: 1500
        });
        this.$router.push('/');
      } catch (error) {
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: error.message
        });
      }
    }
  }
};
</script>
