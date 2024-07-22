<template>
  <div class="modal fade" id="transferenciaModal" tabindex="-1" aria-labelledby="transferenciaModalLabel" aria-hidden="true">
    <div class="modal-dialog modal-dialog-centered">
      <div class="modal-content">
        <div class="modal-header">
          <h5 class="modal-title" id="transferenciaModalLabel">Datos de Transferencia</h5>
          <button type="button" class="btn-close" @click="closeModal" aria-label="Close"></button>
        </div>
        <div class="modal-body">
          <form @submit.prevent="submitTransferData">
            <div class="mb-3">
              <label for="digits" class="form-label">Introduce 4 dígitos para simular la transferencia:</label>
              <input type="text" id="digits" class="form-control" v-model="transferDigits" required>
              <small v-if="!validDigits" class="text-danger">Por favor, ingresa 4 dígitos numéricos válidos.</small>
            </div>
            <div class="mb-3">
              <label for="address" class="form-label">Introduce tu dirección:</label>
              <input type="text" id="address" class="form-control" v-model="address" required>
              <small v-if="!validAddress" class="text-danger">La dirección debe tener más de 6 caracteres.</small>
            </div>
            <button type="submit" class="btn btn-primary">Confirmar</button>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapActions, mapGetters } from 'vuex';
import Swal from 'sweetalert2';
import axios from 'axios';

export default {
  data() {
    return {
      transferDigits: '',
      address: '',
      validDigits: true,
      validAddress: true
    };
  },
  computed: {
    ...mapGetters('carro', ['cartItems']),
    ...mapGetters('autenticacion',['isAuthenticated']) // Asegúrate de que este getter está definido en tu store
  },
  methods: {
    ...mapActions('carro', ['clearCart']),
    async submitTransferData() {
      const digits = String(this.transferDigits).trim();
      this.validDigits = digits.length === 4 && /^\d+$/.test(digits);
      this.validAddress = this.address.length > 6;

      if (this.validDigits && this.validAddress) {
        if (!this.isAuthenticated) {
          Swal.fire({
            title: '¡Error!',
            text: 'Debes iniciar sesión para realizar un pedido.',
            icon: 'error',
            confirmButtonText: 'Cerrar'
          });
          return;
        }

        try {
          const token = this.$store.state.autenticacion.token; 
          console.log(token)// Asumiendo que tu token está almacenado en el estado auth
          const response = await axios.post('http://localhost:3000/api/pedidos', {
            productos: this.cartItems,
            codigo_referencia: this.transferDigits,
            direccion: this.address
          }, {
            headers: {
              Authorization: `Bearer ${token}`
            },
            withCredentials: true
          });

          // Mostrar alerta de éxito
          Swal.fire({
            icon: 'success',
            title: 'Transferencia exitosa',
            text: response.data.mensaje,
            confirmButtonText: 'Cerrar',
          }).then((result) => {
            if (result.isConfirmed) {
              this.$emit('transferencia-success');
            }
          });

          this.clearCart(); // Vaciar el carrito después de la compra
          this.closeModal();
        } catch (error) {
          Swal.fire({
            title: '¡Error!',
            text: error.response ? error.response.data.msg : 'Ocurrió un error inesperado.',
            icon: 'error',
            confirmButtonText: 'Cerrar'
          });
        }
      }
    },
    closeModal() {
      const modal = document.getElementById('transferenciaModal');
      modal.classList.remove('show');
      modal.setAttribute('aria-hidden', 'true');
      modal.setAttribute('style', 'display: none');
      document.body.classList.remove('modal-open');
      const modalBackdrop = document.getElementsByClassName('modal-backdrop')[0];
      if (modalBackdrop) {
        document.body.removeChild(modalBackdrop);
      }
    }
  }
};
</script>

<style scoped>
/* Estilos opcionales para el modal */
</style>
