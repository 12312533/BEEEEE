const rizzLines = [
    "Bebeee, aura magang kamu bener-bener demure, bener-bener mindful hari ini. 💅",
    "POV: Kamu intern paling slay di kantor. Semangat ya Syakira, jangan kena mental! ❤️‍🔥",
    "Kantornya mungkin keren, tapi masih kalah keren sama Bebeee-nya aku. 🫣",
    "Capek ya hari pertama? Sini istirahat di pikiran aku dulu ya Bebeee. 🧠💖",
    "Internship period: 3 bulan. My love for Bebeee: Infinite period. No debat! ♾️",
    "Gak perlu dapet 'Employee of the Month', kamu udah jadi 'Owner of My Heart'. 🏆",
    "Lagi kerja ya? Pantesan duniaku agak sepi, soalnya bintangnya lagi sibuk magang. ✨",
    "Visual Bebeee hari ini 1000/10, Excel pun nggak bisa ngitung cantiknya. 📊🔥",
    "Gak usah pusing mikirin tugas, mikirin gimana cara kita selebrasi aja nanti. 🍽️🎀",
    "Semangat ya Bebeee! Kalau ada yang galak, bilang aku. Biar aku semangatin lagi. 😂"
];

// Masukkan gombalan ke container
const container = document.getElementById('rizz-content');
rizzLines.forEach(text => {
    const card = document.createElement('div');
    card.className = 'rizz-card';
    card.innerText = text;
    container.appendChild(card);
});

// Fungsi untuk mulai video dengan suara & animasi ramai
function startSurprise() {
    const video = document.getElementById('myVideo');
    const frame = document.getElementById('v-frame');
    const btn = document.getElementById('play-btn');

    btn.style.display = 'none'; // Sembunyikan tombol
    frame.style.display = 'block'; // Munculkan video
    
    video.muted = false; // Aktifkan suara
    video.play(); // Jalankan video
    
    // Ledakan confetti awal
    for(let i=0; i<50; i++) {
        spawnEmoji('🎊', '1s');
    }
}

// Background Ramai
function spawnEmoji(fixedIcon = null, fixedDuration = null) {
    const icons = ['🌸', '✨', '🎀', '🧸', '💖', '🍭', '🦋', '⭐', '🔥', '🌈', '🍦', '🐣'];
    const el = document.createElement('div');
    el.className = 'floating';
    el.innerText = fixedIcon || icons[Math.floor(Math.random() * icons.length)];
    el.style.left = Math.random() * 100 + 'vw';
    el.style.fontSize = (Math.random() * 30 + 20) + 'px';
    el.style.setProperty('--d', fixedDuration || (Math.random() * 2 + 2) + 's');
    
    document.getElementById('emoji-layer').appendChild(el);
    setTimeout(() => el.remove(), 4000);
}

// Interval untuk bikin background selalu ramai
setInterval(() => spawnEmoji(), 100); // Muncul setiap 0.1 detik (RAMAI PARAH)