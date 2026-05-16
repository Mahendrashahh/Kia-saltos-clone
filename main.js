const data = [
  {
    title: "5-star safety, BNCAP certified.",
    desc: "The all-new Kia Seltos isn’t just badass on the outside, it’s badass at its core.",
    img: "img/sliderimg1.png"
  },

  {
    title: "Dominating driving experience.",
    desc: "ADAS Level 2 with 21 Autonomous Features gives confidence on every journey.",
    img: "img/sliderimg2.png"
  },

  {
    title: "Enhanced built and space.",
    desc: "Optimised dimensions and expanded interior space for comfort.",
    img: "img/sliderimg3.png"
  },

  {
    title: "Safety crafted from armored steel.",
    desc: "High-strength steel structure ensures maximum crash safety.",
    img: "img/sliderimg4.png"
  }
];

/* =========================================
   SECTION 1 SLIDER
========================================= */

const title = document.getElementById("title");
const desc = document.getElementById("desc");
const sliderImg = document.getElementById("sliderImg");

const pages = document.querySelectorAll(".page");

const prevBtn1 = document.querySelectorAll(".arrow")[0];
const nextBtn1 = document.querySelectorAll(".arrow")[1];

let current = 0;

function showSlide(index) {

  title.innerText = data[index].title;
  desc.innerText = data[index].desc;
  sliderImg.src = data[index].img;

  pages.forEach(page => {
    page.classList.remove("active");
  });

  pages[index].classList.add("active");
}

showSlide(current);

nextBtn1.addEventListener("click", () => {

  current++;

  if (current >= data.length) {
    current = 0;
  }

  showSlide(current);

});

prevBtn1.addEventListener("click", () => {

  current--;

  if (current < 0) {
    current = data.length - 1;
  }

  showSlide(current);

});

pages.forEach((page, index) => {

  page.addEventListener("click", () => {

    current = index;

    showSlide(current);

  });

});


/* =========================================
   VIDEO PROGRESS
========================================= */

const video = document.querySelector(".vid");
const main = document.querySelector(".main");
const playBtn = document.querySelector(".playicon i");

video.play();

video.addEventListener("timeupdate", () => {

  let progress =
    (video.currentTime / video.duration) * 100;

  main.style.width = progress + "%";

  const pauses = [1, 5, 6, 9, 10, 13, 15, 18];

  pauses.forEach((time) => {

    if (
      video.currentTime >= time &&
      video.currentTime < time + 0.15 &&
      !video.paused
    ) {

      video.pause();

      playBtn.classList.remove("ri-pause-circle-line");
      playBtn.classList.add("ri-play-circle-line");

      setTimeout(() => {

        video.play();

        playBtn.classList.remove("ri-play-circle-line");
        playBtn.classList.add("ri-pause-circle-line");

      }, 1000);

    }

  });

});

playBtn.addEventListener("click", () => {

  if (video.paused) {

    video.play();

    playBtn.classList.remove("ri-play-circle-line");
    playBtn.classList.add("ri-pause-circle-line");

  } else {

    video.pause();

    playBtn.classList.remove("ri-pause-circle-line");
    playBtn.classList.add("ri-play-circle-line");

  }

});

playBtn.classList.remove("ri-play-circle-line");
playBtn.classList.add("ri-pause-circle-line");


/* =========================================
   360 VIEW
========================================= */

const car = document.getElementById("car360");
const btn = document.getElementById("view360");
const colors = document.querySelectorAll(".shades");

let totalFrames = 71;
let currentFrame = 1;

let isDragging = false;
let startX = 0;

let viewerActive = false;

let currentCar = "red";

updateImage();

document.querySelector('.shades.a').classList.add('active');

function updateImage() {

  car.src =
    `img/360/${currentCar}/img${currentFrame}.png`;

}

btn.addEventListener("click", () => {

  viewerActive = true;

  btn.style.display = "none";

});

colors.forEach((color) => {

  color.addEventListener("click", () => {

    colors.forEach((c) => {
      c.classList.remove("active");
    });

    color.classList.add("active");

    if (color.classList.contains('a')) {
      currentCar = 'red';
    }

    else if (color.classList.contains('b')) {
      currentCar = 'blue';
    }

    else if (color.classList.contains('c')) {
      currentCar = 'black';
    }

    else if (color.classList.contains('d')) {
      currentCar = 'white';
    }

    currentFrame = 1;

    updateImage();

    viewerActive = false;

    btn.style.display = "block";

  });

});

window.addEventListener("mousedown", (e) => {

  if (!viewerActive) return;

  isDragging = true;

  startX = e.clientX;

});

window.addEventListener("mousemove", (e) => {

  if (!isDragging || !viewerActive) return;

  let moveX = e.clientX - startX;

  if (Math.abs(moveX) > 10) {

    if (moveX > 0) {

      currentFrame++;

      if (currentFrame > totalFrames) {
        currentFrame = 1;
      }

    } else {

      currentFrame--;

      if (currentFrame < 1) {
        currentFrame = totalFrames;
      }

    }

    updateImage();

    startX = e.clientX;

  }

});

window.addEventListener("mouseup", () => {

  isDragging = false;

});


/* =========================================
   SECTION 7 SLIDER
========================================= */

const features7 =
document.querySelectorAll(".seven .feature");

const images7 =
document.querySelectorAll(".seven .image-slider img");

const upBtn = document.getElementById("up");
const downBtn = document.getElementById("down");

const counter7 = document.getElementById("current");

const contentSlider =
document.querySelector(".seven .content-slider");

const sliderSection =
document.querySelector(".seven");

let index7 = 0;

function updateSlider7() {

  features7.forEach(feature => {
    feature.classList.remove("active");
  });

  images7.forEach(img => {
    img.classList.remove("active");
  });

  features7[index7].classList.add("active");
  images7[index7].classList.add("active");

  contentSlider.style.transform =
    `translateY(-${index7 * 250}px)`;

  counter7.innerText = index7 + 1;

}

function nextSlide7() {

  index7++;

  if (index7 >= features7.length) {
    index7 = 0;
  }

  updateSlider7();

}

function prevSlide7() {

  index7--;

  if (index7 < 0) {
    index7 = features7.length - 1;
  }

  updateSlider7();

}

downBtn.addEventListener("click", () => {

  nextSlide7();

  resetAutoplay7();

});

upBtn.addEventListener("click", () => {

  prevSlide7();

  resetAutoplay7();

});

let autoPlay7 = setInterval(nextSlide7, 4000);

function resetAutoplay7() {

  clearInterval(autoPlay7);

  autoPlay7 = setInterval(nextSlide7, 4000);

}

sliderSection.addEventListener("mouseenter", () => {

  clearInterval(autoPlay7);

});

sliderSection.addEventListener("mouseleave", () => {

  autoPlay7 = setInterval(nextSlide7, 4000);

});

updateSlider7();


/* =========================================
   SECTION 8 SLIDER
========================================= */

const features8 =
document.querySelectorAll(".eight .feature");

const images8 =
document.querySelectorAll(".eight .image-box video, .eight .image-box img");

const nextBtn8 =
document.getElementById("next");

const prevBtn8 =
document.getElementById("prev");

const counter8 =
document.getElementById("current8");

const track =
document.querySelector(".eight .feature-track");

let index8 = 0;

function updateSlider8() {

  features8.forEach(feature => {
    feature.classList.remove("active");
  });

  images8.forEach(img => {
    img.classList.remove("active");
  });

  features8[index8].classList.add("active");
  images8[index8].classList.add("active");

  track.style.transform =
    `translateX(-${index8 * 500}px)`;

  counter8.innerText = index8 + 1;

}

function nextSlide8() {

  index8++;

  if (index8 >= features8.length) {
    index8 = 0;
  }

  updateSlider8();

}

function prevSlide8() {

  index8--;

  if (index8 < 0) {
    index8 = features8.length - 1;
  }

  updateSlider8();

}

nextBtn8.addEventListener("click", () => {

  nextSlide8();

  resetAutoplay8();

});

prevBtn8.addEventListener("click", () => {

  prevSlide8();

  resetAutoplay8();

});

let autoplay8 = setInterval(nextSlide8, 4000);

function resetAutoplay8() {

  clearInterval(autoplay8);

  autoplay8 = setInterval(nextSlide8, 4000);

}

document.querySelector(".eight")
.addEventListener("mouseenter", () => {

  clearInterval(autoplay8);

});

document.querySelector(".eight")
.addEventListener("mouseleave", () => {

  autoplay8 = setInterval(nextSlide8, 4000);

});

updateSlider8();

// faq//


/* FAQ */

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item)=>{

    const question = item.querySelector(".faq-question");

    question.addEventListener("click", ()=>{

        faqItems.forEach((faq)=>{
            
            if(faq !== item){
                faq.classList.remove("active");
            }

        });

        item.classList.toggle("active");

    });

});