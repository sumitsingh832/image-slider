
let currentIndex = 0;
let images = [];

const sliderImage = document.getElementById("sliderImage");
const sliderTitle = document.getElementById("sliderTitle");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

// Fetch API
fetch("https://picsum.photos/v2/list?page=1&limit=20")
  .then(res => res.json())
  .then(data => {

    images = data.map((item, index) => ({
      title: `Image ${index + 1}`,
      url: item.download_url
    }));

    console.log(images)

    showImage(0); 
  });

function showImage(index) {

  currentIndex = (index + images.length) % images.length;

  sliderImage.src = images[currentIndex].url;
  sliderImage.alt = images[currentIndex].title;
  sliderTitle.textContent = images[currentIndex].title;
}

prevBtn.addEventListener("click", () => {
  showImage(currentIndex - 1);
});

nextBtn.addEventListener("click", () => {
  showImage(currentIndex + 1);
});

