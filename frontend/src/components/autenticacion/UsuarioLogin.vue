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
            <p>¿No tienes cuenta? <router-link to="/registro">Regístrate</router-link> </p>
          </div>
          <button type="submit" class="btn form-control mt-3 btn-primary">Iniciar Sesión</button>
        </form>
        
        <!-- Notificación -->
        <div v-if="notification.message" :class="['notification', notification.type]">
          <p>{{ notification.message }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapActions } from 'vuex';

export default {
  data() {
    return {
      correo: '',
      clave: '',
      notification: {
        type: '',
        message: ''
      }
    };
  },
  methods: {
    ...mapActions('autenticacion', ['login']),
    async handleSubmit() {
      try {
        await this.login({ correo: this.correo, clave: this.clave });
        this.notification = {
          type: 'success',
          message: 'Inicio de sesión exitoso.'
        };
        // Redirigir después de un corto período de tiempo
        setTimeout(() => {
          this.$router.push('/');
        }, 1500);
        // Ocultar notificación después de 3 segundos
        setTimeout(() => {
          this.notification.message = '';
        }, 3000);
      } catch (error) {
        console.error('Error during login:', error.response ? error.response.data : error.message);
        this.notification = {
          type: 'error',
          message: error.response?.data?.mensaje || 'Error en el inicio de sesión. Inténtelo más tarde.'
        };
        // Ocultar notificación después de 3 segundos
        setTimeout(() => {
          this.notification.message = '';
        }, 3000);
      }
    }
  }
};
</script>

<style scoped>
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
