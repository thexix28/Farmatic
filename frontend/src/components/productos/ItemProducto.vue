<template>
  <div class="card shadow p-3 mb-5 rounded">
    <router-link :to="{ name: 'DetalleProducto', params: { pk_producto: producto.pk_producto } }">
      <img :src="`http://localhost:3000/uploads/${producto.imagen}`" class="p-1 card-img-top" id="imagen" :alt="producto.nombre">
    </router-link>

    <div class="card-body text-center">
      <div class="titulo">
        <h5 class="card-title">{{ producto.nombre }}</h5>
      </div>
      <p class="card-text">${{ producto.precio }}</p>

      <div v-if="showQuantityInput" class="mt-3">
        <button class="btn bg-primary mx-3 rounded-circle" type="button" @click="decrementQuantity">
          <font-awesome-icon icon="fa-solid fa-minus" style="color:#fff" />
        </button>
        <input type="number" class="border rounded input-numero border-dark-subtle" v-model.number="quantity" min="1" readonly>
        <button class="btn bg-primary mx-3 rounded-circle" type="button" @click="incrementQuantity">
          <font-awesome-icon icon="fa-solid fa-plus" style="color:#fff" />
        </button>
      </div>
      <button v-if="showQuantityInput" class="btn btn-primary mt-2 mx-2" @click="confirmAddToCart(producto, quantity)">Confirmar</button>
      <button v-else class="btn btn-primary mt-1 mx-2" @click="handleAddToCart">Agregar</button>
    </div>

    <!-- Componente de notificación -->
    <div v-if="notification.message" :class="['notification', notification.type]">
      <p>{{ notification.message }}</p>
    </div>
  </div>
</template>

<script>
import { mapActions, mapGetters } from 'vuex';

export default {
  name: "ItemProducto",
  props: {
    producto: {
      type: Object,
      required: true,
      validator: (value) => {
        return value && typeof value.pk_producto !== 'undefined';
      }
    }
  },
  data() {
    return {
      quantity: 1,
      showQuantityInput: false,
      notification: {
        type: '',
        message: ''
      }
    };
  },
  computed: {
    ...mapGetters('autenticacion',['isAuthenticated']),
    userName() {
      return this.getUser ? this.getUser.nombre : '';
    }
  },
  methods: {
    ...mapActions('carro', ['addToCart']),
    handleAddToCart() {
      if (this.isAuthenticated) {
        this.toggleQuantityInput();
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
    toggleQuantityInput() {
      this.showQuantityInput = true;
    },
    confirmAddToCart(producto, quantity) {
      this.addToCart({ producto, quantity });
      this.showQuantityInput = false;
      this.quantity = 1;

      this.notification = {
        type: 'success',
        message: 'Su producto se ha añadido con éxito.'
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
.input-numero {
  text-align: center;
  align-content: center;
  align-items: center;
  width: 35px;
  padding: 0;
}

.titulo {
  height: 50px;
}

.card-img-top {
  max-width: 100%;  
  max-height: 200px; 
  display: block;    
  margin: 0 auto;    
  object-fit: contain; 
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
