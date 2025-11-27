const giftBox = document.getElementById("gift-box");
const card = document.getElementById("card");
const music = document.getElementById("music");
const hearts = document.getElementById("hearts");

// Try autoplay
music.volume = 0.6;
music.play().catch(() => {
  console.log("Autoplay blocked — will play when user clicks.");
});

// When click gift box → open + show card + play music
giftBox.addEventListener("click", () => {
  giftBox.addEventListener('click', openGift);
giftBox.addEventListener('touchstart', openGift);
    giftBox.classList.add("open");

  card.classList.remove("hidden");

  // play music
  music.play();

  // Start hearts
  createHearts();
});

// Create floating hearts
function createHeart() {
  const heart = document.createElement('div');
  heart.classList.add('heart');

  // สุ่มตำแหน่งแนวนอนรอบกึ่งกลาง
  const x = window.innerWidth/2 + (Math.random() * 100 - 50);
  const y = window.innerHeight/2 + (Math.random() * 50 - 25);
  heart.style.left = x + 'px';
  heart.style.top = y + 'px';

  document.querySelector('.heart-container').appendChild(heart);

  // ลบหัวใจหลัง animation เสร็จ
  setTimeout(() => {
    heart.remove();
  }, 3000);
}

// สร้างหัวใจทุก 300ms
setInterval(createHeart, 300);




giftBox.addEventListener('click', () => {
  giftBox.classList.add('open');

  // 1.5 วินาทีหลังเปิด → กลับเป็นเหมือนเดิม
  setTimeout(() => {
    giftBox.classList.remove('open');
  }, 1500);
});


