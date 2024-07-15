<template>
  <div class="container mt-4">
    <div class="row justify-content-center d-flex">
      <div class="col-md-4">
        <router-link to="/"><img src="../../../public/logo.jpg" class="mx-auto d-block img-fluid mb-3" alt=""></router-link>
        <form class="border light-subtle rounded p-3" @submit.prevent="handleSubmit">
          <legend>Crear Cuenta</legend>
          <div class="form-group mt-3">
            <font-awesome-icon icon="fa-solid fa-user" class="px-2"/>
            <label class="mb-1" for="nombre">Nombre</label>
            <input v-model="nombre" type="text" required class="form-control" id="nombre" placeholder="Ingrese su nombre">
          </div>
          <div class="form-group mt-3">
            <font-awesome-icon icon="fa-solid fa-user" class="px-2"/>
            <label class="mb-1" for="apellido">Apellido</label>
            <input v-model="apellido" type="text" required class="form-control" id="apellido" placeholder="Ingrese su apellido">
          </div>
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
            <p>¿Ya tienes cuenta? <router-link to="/login">Iniciar Sesión</router-link> </p>
          </div>
          <button type="submit" class="btn form-control mt-3 btn-primary">Crear Cuenta</button>
        </form>
      </div>
    </div>
  </div>
</template>

<script>
//import { mapActions } from 'vuex';
import axios from 'axios';

export default {
  data() {
    return {
      nombre: '',
      apellido: '',
      correo: '',
      clave: '',
    };
  },
  methods: {
    //...mapActions('autenticacion', ['register']),
    async handleSubmit() {
      /*try {
        await this.register({ nombre: this.nombre, apellido: this.apellido, correo: this.correo, clave: this.clave });
        alert('Registro exitoso, ahora puedes iniciar sesión.');
        this.$router.push('/login');
      } catch (error) {
        alert(error.message);
      }*/

      try {
      const { data } = await axios.post('http://localhost:3000/api/usuarios', { nombre: this.nombre, apellido: this.apellido, correo: this.correo, clave: this.clave });
      console.log(data)
      // Aquí puedes manejar el registro exitoso, por ejemplo, redirigiendo al usuario a la página de inicio de sesión
    } catch (error) {
      throw new Error('Error en el registro: ' + error.response.data.mensaje);
    }
    },
  },
};
</script>
