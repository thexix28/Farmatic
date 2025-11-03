<template>
  <div class="container text-center mt-5">
    <div class="row">
      <div class="col div-img">
        <img :src="`http://localhost:3000/uploads/${producto.imagen}`" alt="Imagen del producto" class="img-fluid img">
      </div>
      <div class="col text-left">
        <div v-if="producto">
          <h5 class="my-4">{{ producto.nombre }}</h5>
          <p class="my-4"><b>${{ producto.precio }}</b></p>
          <p class="my-4">{{ producto.descripcion }}</p>
          <div class="mb-3">
            <button class="btn bg-primary mx-3 rounded-circle" type="button" @click="decrementQuantity">
              <font-awesome-icon icon="fa-solid fa-minus" style="color:#fff" />
            </button>
            <input type="number" class="border rounded input-numero border-dark-subtle" v-model.number="quantity" min="1" readonly>
            <button class="btn bg-primary mx-3 rounded-circle" type="button" @click="incrementQuantity">
              <font-awesome-icon icon="fa-solid fa-plus" style="color:#fff" />
            </button>
          </div>
          <button class="btn btn-primary mt-1 mx-2" @click="handleAddToCart">Agregar</button>
        </div>
        <div v-else>
          <p>Cargando detalles del producto...</p>
        </div>
        <div class="separador"></div>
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
import { mapActions, mapGetters } from 'vuex';

export default {
  name: 'DetalleProducto',
  data() {
    return {
      producto: {}, // Inicializa como objeto vacío
      quantity: 1,
      notification: {
        type: '',
        message: ''
      }
    };
  },
  created() {
    this.fetchProductDetails();
  },
  computed: {
    ...mapGetters('autenticacion',['isAuthenticated']),
  },
  methods: {
    ...mapActions('carro', ['addToCart']),
    async fetchProductDetails() {
      const pk_producto = this.$route.params.pk_producto; 
      try {
        const response = await axios.get(`http://localhost:3000/api/productos/${pk_producto}`);
        this.producto = response.data.data; 
      } catch (error) {
        this.notification = {
          type: 'error',
          message: 'Error al cargar los detalles del producto.'
        };
        setTimeout(() => {
          this.notification.message = '';
        }, 3000);
      }
    },
    handleAddToCart() {
      if (this.isAuthenticated) {
        this.confirmAddToCart(this.producto, this.quantity);
      } else {
        this.notification = {
          type: 'error',
          message: 'Debes iniciar sesión para añadir productos al carrito.'
        };
        setTimeout(() => {
          this.notification.message = '';
        }, 3000);
      }
    },
    confirmAddToCart(producto, quantity) {
      this.addToCart({ producto, quantity });
      this.quantity = 1;
      this.notification = {
        type: 'success',
        message: 'Producto añadido al carrito exitosamente.'
      };
      setTimeout(() => {
        this.notification.message = '';
      }, 3000);
    },
    incrementQuantity() {
      this.quantity++;
    },
    decrementQuantity() {
      if (this.quantity > 1) {
        this.quantity--;
      }
    }
  }
};
</script>

<style scoped>
.div-img {
  width: 300px;
  height: 300px;
}

img {
  width: 300px;
  height: 300px;
}

.separador {
  height: 200px;
}

.text-left {
  text-align: left;
}

.input-numero {
  text-align: center;
  align-content: center;
  align-items: center;
  width: 35px;
  padding: 0;
  height: 30px;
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
