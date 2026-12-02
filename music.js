/* ============================================================
   THEME SONG (YouTube player)
   Uses the songLink from config.js. Browsers only let sound start
   after a click, which is why the site has a "click to enter" screen.
   ============================================================ */

let songPlayer = null;
let playWhenReady = false;

function getYouTubeId(link) {
  const match = (link || "").match(/(?:v=|youtu\.be\/|shorts\/|embed\/)([A-Za-z0-9_-]{11})/);
  return match ? match[1] : null;
}

function setUpThemeSong() {
  const box = document.getElementById("songPlayer");
  if (!box) return;

  const id = getYouTubeId(SITE.songLink);
  if (!id) {
    box.innerHTML = "<p class='song-empty'>🎵 Theme song coming soon!</p>";
    return;
  }

  // YouTube calls this function once its player code has loaded
  window.onYouTubeIframeAPIReady = function () {
    songPlayer = new YT.Player("songPlayer", {
      videoId: id,
      width: "100%",
      height: "100%",
      playerVars: { playsinline: 1, rel: 0 },
      events: { onReady: function () { if (playWhenReady) playThemeSong(); } },
    });
  };
  const script = document.createElement("script");
  script.src = "https://www.youtube.com/iframe_api";
  document.body.appendChild(script);
}

function playThemeSong() {
  if (!songPlayer || !songPlayer.playVideo) { playWhenReady = true; return; }
  songPlayer.unMute();
  songPlayer.playVideo();
  // If the browser blocked it, ask them to tap play
  setTimeout(function () {
    const tip = document.getElementById("songTip");
    if (tip && songPlayer.getPlayerState && songPlayer.getPlayerState() !== 1) {
      tip.textContent = "🎵 Tap ▶ to start our theme song!";
    }
  }, 2500);
}

setUpThemeSong();
