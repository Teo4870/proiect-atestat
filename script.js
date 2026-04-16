let playing = false;
let currentSong = 0;

const audio = document.getElementById("music");
const cd = document.getElementById("cd");
const miniCd = document.getElementById("miniCd"); // 👈 ADĂUGAT

const playBtn = document.getElementById("playBtn");

/* =========================
   SONGS (with covers)
   ========================= */
const songs = [
  {
    file: "assets/audio/Supernatural.mp3",
    cover: "assets/images/supernatural.jpeg"
  },
  {
    file: "assets/audio/xo.mp3",
    cover:"assets/images/xo.jpeg"
  },
  {
    file: "assets/audio/chamber 5.mp3",
    cover: "assets/images/chamber5.jpeg"
  },
  {
    file: "assets/audio/lucky.mp3",
    cover: "assets/images/lucky.jpeg"
  },
  {
    file: "assets/audio/Flashover.mp3",
    cover: "assets/images/flashover.jpeg"
  },
  {
    file: "assets/audio/attention.mp3",
    cover: "assets/images/attention.jpeg"
  },
  {
    file: "assets/audio/Tick-Tack.mp3",
    cover: "assets/images/ticktack.jpeg"
  },
  {
    file: "assets/audio/dance illit.mp3",
    cover: "assets/images/dance illit.jpeg"
  },
  {
    file: "assets/audio/NewJeans.mp3",
    cover: "assets/images/newjeans.jpeg"
  },
  {
    file: "assets/audio/jellyous.mp3",
    cover: "assets/images/jellyous.jpeg"
  },
  {
    file: "assets/audio/ETA.mp3",
    cover: "assets/images/eta.jpeg"
  },
  {
    file: "assets/audio/not cute.mp3",
    cover: "assets/images/notcute.jpeg"
  },
  {
    file: "assets/audio/eyes only.mp3",
    cover: "assets/images/eyes only.jpeg"
  },
  {
    file: "assets/audio/flicker.mp3",
    cover: "assets/images/flicker.jpeg"
  },
  {
    file: "assets/audio/magnetic.mp3",
    cover: "assets/images/magnetic.jpeg"
  },
  {
    file: "assets/audio/the light.mp3",
    cover: "assets/images/the light.jpeg"
  }
];

/* =========================
   UI SYNC
   ========================= */
function syncUI() {
  document.querySelectorAll("#play, #playBtn").forEach(btn => {
    if (btn) btn.innerHTML = playing ? "⏸" : "▶";
  });
}

/* =========================
   AUDIO ENGINE
   ========================= */
window.audioEngine = {

  setTrack() {
    if (!audio || !songs.length) return;

    const track = songs[currentSong];

    audio.src = track.file;

    // 🎧 ONLY MINI CD changes
    if (miniCd) {
      miniCd.src = track.cover;
    }
  },

  play() {
    if (!audio) return;

    this.setTrack();
    audio.play();

    playing = true;

    // ❗ CD mare rămâne neatins
    if (cd) cd.classList.add("rotate");

    syncUI();
  },

  pause() {
    if (!audio) return;

    audio.pause();
    playing = false;

    if (cd) cd.classList.remove("rotate");

    syncUI();
  },

  next() {
    currentSong = (currentSong + 1) % songs.length;
    this.play();
  },

  prev() {
    currentSong = (currentSong - 1 + songs.length) % songs.length;
    this.play();
  }
};

/* =========================
   CD CONTROL 
   ========================= */
function toggleMusic() {
  if (!audio) return;

  if (playing) {
    window.audioEngine.pause();
  } else {
    window.audioEngine.play();
  }
}

function nextTrack() {
  window.audioEngine.next();
}

function prevTrack() {
  window.audioEngine.prev();
}

/* =========================
   CONTROLS
   ========================= */
document.getElementById("play")?.addEventListener("click", () => {
  if (playing) {
    window.audioEngine.pause();
  } else {
    window.audioEngine.play();
  }
});

document.getElementById("next")?.addEventListener("click", () => {
  window.audioEngine.next();
});

document.getElementById("prev")?.addEventListener("click", () => {
  window.audioEngine.prev();
});

/* =========================
   AUTO NEXT
   ========================= */
audio?.addEventListener("ended", () => {
  window.audioEngine.next();
});

/* =========================
   PAGE SYSTEM
   ========================= */
function showSection(id) {
  document.querySelectorAll(".page").forEach(p => {
    p.classList.remove("active");
  });

  document.getElementById(id).classList.add("active");
}

document.querySelector(".title").addEventListener("click", () => {
  document.body.classList.toggle("picnic-mode");
});

const moodboard = document.querySelector(".moodboard");

moodboard?.addEventListener("click", () => {
  document.body.classList.toggle("memory-mode");
});

document.querySelectorAll("#proscons .card").forEach(card => {
  card.addEventListener("click", () => {
    card.classList.toggle("flipped");
  });
});