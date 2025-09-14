function play(item) {
  const videoPlayer = document.getElementById("video-player");
  const audioPlayer = document.getElementById("audio-player");
  const audioThumb = document.getElementById("audio-thumb");

  if (item.type === "video") {


    audioPlayer.pause();
    audioPlayer.classList.add("hidden");
    audioThumb.classList.add("hidden");
    videoPlayer.classList.remove("hidden");
    videoPlayer.src = item.src;
    videoPlayer.load();
    videoPlayer.play();

  } else {
    videoPlayer.pause();
    videoPlayer.classList.add("hidden");
    audioPlayer.classList.remove("hidden");
    audioThumb.classList.remove("hidden");
    audioThumb.src = item.thumb;
    audioPlayer.src = item.src;
    audioPlayer.load();
    audioPlayer.play();
  }
}

const videoPlayer = document.getElementById("video-player");
const audioPlayer = document.getElementById("audio-player");
const progress = document.getElementById("progress");
const currentT = document.getElementById("CT");
const fullDuration = document.getElementById("duration");
const fullscreenBtn = document.getElementById("fullscreenBtn");

function formatTime(sec) {
  const minutes = Math.floor(sec / 60) || 0;
  const seconds = Math.floor(sec % 60) || 0;
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

function activePlayer() {
  if (!videoPlayer.classList.contains("hidden")) return videoPlayer;
  if (!audioPlayer.classList.contains("hidden")) return audioPlayer;
  return null;
}

function controlEve(player) {
  player.addEventListener("loadedmetadata", () => {
    progress.max = player.duration;
    fullDuration.textContent = formatTime(player.duration);
  });

  player.addEventListener("timeupdate", () => {
    progress.value = player.currentTime;
    currentT.textContent = formatTime(player.currentTime);
  });

  progress.addEventListener("input", () => {
    player.currentTime = progress.value;
  });
}

controlEve(videoPlayer);
controlEve(audioPlayer);

document.getElementById("playBtn").addEventListener("click", () => {
  const active = activePlayer();
  active && active.play();
});

document.getElementById("pauseBtn").addEventListener("click", () => {
  const active = activePlayer();
  active && active.pause();
});

document.getElementById("volumeSlider").addEventListener("input", (e) => {
  const active = activePlayer();
  if (active) active.volume = e.target.value;
});

fullscreenBtn.addEventListener("click", () => {
  if (!videoPlayer.classList.contains("hidden")) {
    if (videoPlayer.requestFullscreen) {
      videoPlayer.requestFullscreen();
    }
  } else if (!audioPlayer.classList.contains("hidden")) {
    alert("Fullscreen only for videos ");
  }
});
