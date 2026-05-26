// Helper function to pause all videos on the page
function pauseAllVideos() {
  var videos = document.querySelectorAll("video");
  videos.forEach(function (video) {
    video.pause();
  });
}

// 1. Music Tab Switching Functionality
function switchTab(tabId) {
  pauseAllVideos();

  var tabs = document.querySelectorAll(".music-tab");
  tabs.forEach(function (tab) {
    tab.style.display = "none";
  });

  document.getElementById(tabId).style.display = "block";
}

// 2. Idol Switching Functionality
function switchIdol(idolId) {
  pauseAllVideos();

  var tabs = document.querySelectorAll(".idol-tab");
  tabs.forEach(function (tab) {
    tab.style.display = "none";
  });

  document.getElementById(idolId).style.display = "block";
}

// 3. Exclusive Playback System (Prevent Audio Overlapping)
document.addEventListener(
  "play",
  function (e) {
    var allVideos = document.querySelectorAll("video");
    allVideos.forEach(function (video) {
      if (video !== e.target) {
        video.pause();
      }
    });
  },
  true,
);

document.addEventListener("DOMContentLoaded", function () {
  // Look at the current website address
  const urlParams = new URLSearchParams(window.location.search);

  // Check if there is an instruction for an idol
  const requestedIdol = urlParams.get("idol");
  if (requestedIdol) {
    // If we found one, automatically switch to that tab!
    switchIdol(requestedIdol);
  }

  // Check if there is an instruction for a video tab
  const requestedVideo = urlParams.get("video");
  if (requestedVideo) {
    // If we found one, automatically switch to that tab!
    switchTab(requestedVideo);
  }
});
