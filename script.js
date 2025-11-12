// Efek glowing teks secara berkala
const title = document.querySelector("h1");

setInterval(() => {
  title.style.textShadow = "0 0 15px #00bcd4, 0 0 30px #00bcd4";
  setTimeout(() => {
    title.style.textShadow = "none";
  }, 1000);
}, 3000);

console.log("Website berhasil dimuat!");
