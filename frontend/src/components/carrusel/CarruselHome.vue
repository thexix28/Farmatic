<!-- src/components/Carousel.vue -->
<template>
  <div id="carouselExample" class="carousel my-3   slide mx-auto " data-bs-ride="carousel">
    <div class="carousel-inner">
      <div class="carousel-item active">
        <img src="../../assets/10_7_2024 8_59_42.png" class="d-block rounded-2 w-100 d object-fit-cover" alt="...">
      </div>
      <div class="carousel-item">
        <img src="../../assets/1370270102coca-1024x445.jpg" class="d-block rounded-2 d w-100" alt="...">
      </div>
      <div class="carousel-item">
        <img src="../../assets/inkia-natural.jpg" class="d-block rounded-2  d  w-100" alt="...">
      </div>
      <div class="carousel-item">
        <img src="../../assets/A.Vogel_Main_Banner_0-1068x455.jpg" class="d-block d rounded-2 w-100" alt="...">
      </div>
    </div>
    <button class="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
      <span class="carousel-control-prev-icon" aria-hidden="true"></span>
      <span class="visually-hidden">Previous</span>
    </button>
    <button class="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
      <span class="carousel-control-next-icon" aria-hidden="true"></span>
      <span class="visually-hidden">Next</span>
    </button>
  </div>
</template>

<script>
export default {
  name: 'CarruselHome'
};
</script>

<style scoped>
.carousel {
  width:100%;
  height: 450px;
 
}
.d{
  height: 450px;
  margin-bottom: 30px;
}

.carousel .carousel-control-prev-icon,
.carousel .carousel-control-next-icon {
  filter: invert(100%); /* Makes the icons a bit gray */
}
</style>
