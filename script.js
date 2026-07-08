// Services Section Swiper
var swiper1 = new swiper(".mySwiperservices", {
  slidesPerView: 1,
  spaceBetween: 10,
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  breakpoints: {
    700: {
      //..apply this before 700px and after 1024px
      slidesPerView: 2,
      spaceBetween: 40,
    },
    1024: {
      //apply this before 1024px screen width
      slidesPerView: 3,
      spaceBetween: 20,
    },
  },
});

// Team Section Swiper
var swiper2 = new swiper(".mySwiperteam", {
  slidesPerView: 1,
  spaceBetween: 10,
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  breakpoints: {
    //and after 560px width slide is 1
    560: {
      //...after 950px width slide is 2
      slidesPerView: 2,
      spaceBetween: 20,
    },
    950: {
      //...after 1250px width slide is 3
      slidesPerView: 3,
      spaceBetween: 40,
    },
    1250: {
      //..before 1250px width slide is 4
      slidesPerView: 4,
      spaceBetween: 50,
    },
  },
});

//....testimonials....

var swiper = new swiper(".mySwipertesti", {
  pagination: {
    el: ".swiper-pagination",
    clickable: true, // Allows users to click on pagination bullets
  },
  loop: true, // Enables infinite scrolling
  autoplay: {
    delay: 3000, // Auto-slide every 3 seconds
    disableOnInteraction: false,
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
});
