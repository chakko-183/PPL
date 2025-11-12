const fs = require("fs");

// Pastikan file index.html ada
if (!fs.existsSync("index.html")) {
  console.error("❌ File index.html tidak ditemukan!");
  process.exit(1);
}

// Pastikan identitas mahasiswa tercantum
const html = fs.readFileSync("index.html", "utf8");

if (!html.includes("Achmad Sujatmiko Su'ud") || !html.includes("230411100")) {
  console.error("❌ Identitas mahasiswa belum lengkap di index.html!");
  process.exit(1);
}

console.log("✅ Semua tes berhasil!");
