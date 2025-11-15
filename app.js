const swiper = new Swiper('.swiper', {
    
    direction: "horizontal",
    loop: false,
    slidesPerView: 2,
    spaceBetween: 25,
  
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
  });