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
import { mapActions } from 'vuex';
import Swal from 'sweetalert2';

export default {
  data() {
    return {
      transferDigits: '',
      address: '',
      validDigits: true,
      validAddress: true
    };
  },
  methods: {
    ...mapActions('carro', ['clearCart']),
    submitTransferData() {
      const digits = String(this.transferDigits).trim();
      this.validDigits = digits.length === 4 && /^\d+$/.test(digits);
      this.validAddress = this.address.length > 6;

      if (this.validDigits && this.validAddress) {
        this.clearCart();
        this.closeModal();
        
        // SweetAlert para transferencia exitosa
        Swal.fire({
          icon: 'success',
          title: 'Transferencia exitosa',
          text: 'Su pedido ya va en camino.',
          confirmButtonText: 'Cerrar',
        }).then((result) => {
          if (result.isConfirmed) {
            this.$emit('transferencia-success');
          }
        });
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
