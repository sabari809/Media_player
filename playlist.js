const mediaLib = [
  {
    "type": "audio",
    "title": "Anbe en Anbe",
    "src": "assets/audio/anbe en anbe.mp3",
    "thumb": "https://img.youtube.com/vi/c5J6TznPWrA/maxresdefault.jpg"
  },
  {
    "type": "video",
    "title": "Vaarayo Vaarayo",
    "src": "assets/video/Varayo.mp4",
    "thumb": "https://img.youtube.com/vi/2R0uOHTEFJE/maxresdefault.jpg"
  },
  {
    "type": "audio",
    "title": "Unnai kaanadhu naan",
    "src": "assets/audio/unai kanathu.mp3",
    "thumb": "https://img.youtube.com/vi/tO2_Tpp4DeE/maxresdefault.jpg"
  },
  {
    "type": "video",
    "title": "Vaya en Veera",
    "src": "assets/video/VayaenVeera.mp4",
    "thumb": "https://img.youtube.com/vi/efBqZ4dIXDw/maxresdefault.jpg"
  }
];

document.addEventListener("DOMContentLoaded", () => {
  const audioContainer = document.querySelector(".Agridcontainer");
  const videoContainer = document.querySelector(".Vgridcontainer");

  mediaLib.forEach((item) => {
    const card = document.createElement("div");
    card.classList.add("gridCard");

    card.innerHTML = `
      <img src="${item.thumb}" alt="${item.title}" width="50" height="50" loading="lazy">
      <div class="player">
        <h4>${item.title}</h4>
        <i class="fa-solid fa-play"></i>
      </div>`;

    if (item.type === "audio") {
      audioContainer.appendChild(card);
    } else {
      videoContainer.appendChild(card);
    }

    card.addEventListener("click", () => play(item));
  });

  document.querySelectorAll(".tabBtn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tabBtn").forEach(allbtn => allbtn.classList.remove("active"));
      btn.classList.add("active");
      document.querySelectorAll(".playlist > div").forEach(Alldiv => Alldiv.classList.add("hidden"));
      document.getElementById(btn.dataset.target).classList.remove("hidden");
    });
  });
});
