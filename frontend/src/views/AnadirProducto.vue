<template>
  <div class="container mt-5" v-if="isAdmin">
    <h3 class="my-4">Añadir Nuevo Producto</h3>
    <form @submit.prevent="handleSubmit">
      <div class="mb-3">
        <label for="productName" class="form-label">Nombre del Producto</label>
        <input 
          type="text" 
          placeholder="Nombre del producto" 
          class="form-control" 
          id="productName" 
          v-model="productName" 
          @input="validateProductName" 
          required
        >
        <div v-if="errors.productName" class="text-danger">{{ errors.productName }}</div>
      </div>
      <div class="mb-3">
        <label for="productDescription" class="form-label">Descripción</label>
        <textarea 
          class="form-control" 
          placeholder="Descripcion" 
          id="productDescription" 
          v-model="productDescription" 
          @input="validateProductDescription" 
          required
        ></textarea>
        <div v-if="errors.productDescription" class="text-danger">{{ errors.productDescription }}</div>
      </div>
      <div class="mb-3">
        <label for="productCategoria" class="form-label">Categoría</label>
        <select 
          class="form-control" 
          id="productCategoria" 
          v-model="productCategoria" 
          required
        >
          <option v-for="categoria in categorias" :key="categoria.pk_categoria" :value="categoria.pk_categoria">
            {{ categoria.categoria }}
          </option>
        </select>
        <div v-if="errors.productCategoria" class="text-danger">{{ errors.productCategoria }}</div>
      </div>
      <div class="mb-3">
        <label for="productCantidad" class="form-label">Cantidad (Uds)</label>
        <input 
          type="number" 
          placeholder="Uds" 
          class="form-control" 
          id="productCantidad" 
          v-model="productCantidad" 
          @input="validateProductCantidad" 
          required
        >
        <div v-if="errors.productCantidad" class="text-danger">{{ errors.productCantidad }}</div>
      </div>
      <div class="mb-3">
        <label for="productPrice" class="form-label">Precio ($)</label>
        <input 
          type="number" 
          placeholder="$" 
          step="0.01" 
          class="form-control" 
          id="productPrice" 
          v-model="productPrice" 
          @input="validateProductPrice" 
          required
        >
        <div v-if="errors.productPrice" class="text-danger">{{ errors.productPrice }}</div>
      </div>
      <div class="mb-3">
        <label for="productImage" class="form-label">Imagen</label>
        <input 
          type="file" 
          class="form-control" 
          id="productImage" 
          @change="handleFileChange" 
          accept="image/*" 
          required
        >
      </div>
      <button type="submit" class="btn mt-3 btn-primary">Añadir Producto</button>
    </form>

    <!-- Notificaciones -->
    <div v-if="notification.message" :class="['notification', notification.type]">
      <p>{{ notification.message }}</p>
    </div>
  </div>
  <div v-else>
    <p>No tienes permiso para acceder a esta sección.</p>
  </div>
</template>

<script>
import axios from 'axios';
import { mapGetters } from 'vuex';

export default {
  name: 'AnadirProducto',
  data() {
    return {
      productName: '',
      productDescription: '',
      productCategoria: '',
      productCantidad: '',
      productPrice: '',
      productImage: null,
      categorias: [],
      errors: {},
      notification: {
        type: '',
        message: ''
      }
    };
  },
  computed: {
    ...mapGetters('autenticacion', ['isAdmin'])
  },
  async created() {
    if (!this.isAdmin) {
      this.$router.push('/'); // Redirige si no es administrador
    } else {
      try {
        const { data } = await axios.get('http://localhost:3000/api/productos/categorias');
        this.categorias = data.data;
      } catch (error) {
        this.notification = {
          type: 'error',
          message: 'Error al obtener categorías.'
        };
        setTimeout(() => {
          this.notification.message = '';
        }, 3000);
      }
    }
  },
  methods: {
    handleFileChange(event) {
      const file = event.target.files[0];
      if (file) {
        this.productImage = file;
      }
    },
    validateProductName() {
      if (this.productName.length < 4) {
        this.errors.productName = 'El nombre debe tener al menos 4 caracteres.';
      } else {
        delete this.errors.productName;
      }
    },
    validateProductDescription() {
      if (this.productDescription.length < 10) {
        this.errors.productDescription = 'La descripción debe tener al menos 10 caracteres.';
      } else {
        delete this.errors.productDescription;
      }
    },
    validateProductCantidad() {
      if (!Number.isInteger(Number(this.productCantidad)) || this.productCantidad < 1) {
        this.errors.productCantidad = 'La cantidad debe ser un número entero mayor que 0.';
      } else {
        delete this.errors.productCantidad;
      }
    },
    validateProductPrice() {
      const priceRegex = /^\d+(\.\d{1,2})?$/;
      if (!priceRegex.test(this.productPrice) || this.productPrice <= 0) {
        this.errors.productPrice = 'El precio debe ser un número mayor que 0 con hasta 2 decimales.';
      } else {
        delete this.errors.productPrice;
      }
    },
    async handleSubmit() {
      this.validateProductName();
      this.validateProductDescription();
      this.validateProductCantidad();
      this.validateProductPrice();
      
      if (Object.keys(this.errors).length === 0) {
        const formData = new FormData();
        formData.append('nombre', this.productName);
        formData.append('descripcion', this.productDescription);
        formData.append('fk_categoria', this.productCategoria);
        formData.append('cantidad', this.productCantidad);
        formData.append('precio', this.productPrice);
        formData.append('imagen', this.productImage);
        
        try {
          const response = await axios.post('http://localhost:3000/api/productos/crear_producto', formData, {
            headers: {
              'Content-Type': 'multipart/form-data',
            }
          });
          if (response.status === 201) {
            this.notification = {
              type: 'success',
              message: 'Producto añadido exitosamente.'
            };
          }
        } catch (error) {
          this.notification = {
            type: 'error',
            message: error.response?.data?.msg || 'Ocurrió un error. Inténtelo más tarde.'
          };
        }

        // Limpiar campos después del envío
        this.productName = '';
        this.productDescription = '';
        this.productCategoria = '';
        this.productCantidad = '';
        this.productPrice = '';
        this.productImage = null;
      } else {
        this.notification = {
          type: 'error',
          message: 'Corrige los errores antes de enviar.'
        };
      }

      // Ocultar notificación después de 3 segundos
      setTimeout(() => {
        this.notification.message = '';
      }, 3000);
    }
  }
};
</script>

<style scoped>
.container {
  max-width: 600px;
}

#productDescription {
  resize: none;
  height: 100px;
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

.text-danger {
  color: red;
}
</style>
