<template>
  <div class="container mt-4">
    <div class="row justify-content-center d-flex">
      <div class="col-md-4">
        <router-link to="/"><img src="../../../public/logo.jpg" class="mx-auto d-block img-fluid mb-3" alt=""></router-link>
        <form class="border light-subtle rounded p-3" @submit.prevent="handleSubmit">
          <legend>Crear Cuenta</legend>
          
          <!-- Nombre -->
          <div class="form-group mt-3">
            <font-awesome-icon icon="fa-solid fa-user" class="px-2"/>
            <label class="mb-1" for="nombre">Nombre</label>
            <input v-model="nombre" type="text" required class="form-control" id="nombre" placeholder="Ingrese su nombre">
            <div v-if="errores.nombre" class="text-danger">{{ errores.nombre }}</div>
          </div>
          
          <!-- Apellido -->
          <div class="form-group mt-3">
            <font-awesome-icon icon="fa-solid fa-user" class="px-2"/>
            <label class="mb-1" for="apellido">Apellido</label>
            <input v-model="apellido" type="text" required class="form-control" id="apellido" placeholder="Ingrese su apellido">
            <div v-if="errores.apellido" class="text-danger">{{ errores.apellido }}</div>
          </div>
          
          <!-- Correo -->
          <div class="form-group mt-3">
            <font-awesome-icon icon="fa-solid fa-envelope" class="px-2"/>
            <label class="mb-1" for="correo">Correo Electrónico</label>
            <input v-model="correo" type="email" required class="form-control" id="correo" placeholder="Ingrese su correo">
            <div v-if="errores.correo" class="text-danger">{{ errores.correo }}</div>
          </div>
          
          <!-- Contraseña -->
          <div class="form-group mt-3">
            <font-awesome-icon icon="fa-solid fa-lock" class="px-2" />
            <label class="mb-1" for="clave">Contraseña</label>
            <input v-model="clave" required type="password" class="form-control" id="clave" placeholder="Ingrese su contraseña">
            <div v-if="errores.clave" class="text-danger">{{ errores.clave }}</div>
          </div>
          
          <div class="form-group mt-4">
            <p>¿Ya tienes cuenta? <router-link to="/login">Iniciar Sesión</router-link> </p>
          </div>
          
          <button type="submit" class="btn form-control mt-3 btn-primary">Crear Cuenta</button>
          
          <!-- Error genérico -->
          <div v-if="errores.generico" class="text-danger mt-3">{{ errores.generico }}</div>
        </form>
      </div>
    </div>
    <!-- Componente de notificación -->
    <div v-if="notification.message" :class="['notification', notification.type]">
      <p>{{ notification.message }}</p>
    </div>
  </div>
</template>

<script>
import axios from 'axios';

export default {
  data() {
    return {
      nombre: '',
      apellido: '',
      correo: '',
      clave: '',
      errores: {},
      notification: {
        type: '',
        message: ''
      }
    };
  },
  methods: {
    async handleSubmit() {
      this.errores = {}; // Limpiar errores
      let valido = true;

      // Validar Nombre
      if (!/^[A-Za-z]{4,}$/.test(this.nombre)) {
        this.errores.nombre = 'El nombre debe tener al menos 4 caracteres';
        valido = false;
      }

      // Validar Apellido
      if (!/^[A-Za-z]{4,}$/.test(this.apellido)) {
        this.errores.apellido = 'El apellido debe tener al menos 4 caracteres';
        valido = false;
      }

      // Validar Correo
      if (!this.validarCorreo(this.correo)) {
        this.errores.correo = 'El correo electrónico no es válido.';
        valido = false;
      }

      // Validar Contraseña
      if (this.clave.length < 6) {
        this.errores.clave = 'La contraseña debe tener al menos 6 caracteres.';
        valido = false;
      }

      // Si no es válido, detener el envío del formulario
      if (!valido) return;

      try {
        await axios.post('http://localhost:3000/api/usuarios', {
          nombre: this.nombre,
          apellido: this.apellido,
          correo: this.correo,
          clave: this.clave
        });

        this.notification = {
          type: 'success',
          message: 'Tu cuenta ha sido creada exitosamente.'
        };

        // Redirigir después de un corto período de tiempo
        setTimeout(() => {
          this.$router.push('/login');
        }, 2000);

        // Ocultar notificación después de 3 segundos
        setTimeout(() => {
          this.notification.message = '';
        }, 3000);

      } catch (error) {
        if (error.response && error.response.status === 400) {
          this.errores.correo = 'El correo ya está en uso, elija otro.';
        } else {
          this.notification = {
            type: 'error',
            message: 'Error en el registro: ' + (error.response?.data?.mensaje || 'Ocurrió un error, inténtelo más tarde.')
          };
          // Ocultar notificación después de 3 segundos
          setTimeout(() => {
            this.notification.message = '';
          }, 3000);
        }
      }
    },
    validarCorreo(correo) {
      const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
      return re.test(correo);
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
.text-danger {
  color: red;
}
</style>
