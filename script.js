let mybutton = document.getElementById("topBtn");

function topFunction() {
  document.documentElement.scrollTop = 0; 
}

document.querySelectorAll('.hover-video').forEach(video => {
    video.addEventListener('mouseenter', () => video.play());
    video.addEventListener('mouseleave', () => {
      video.pause();
      video.currentTime = 0; // Remove this line to pause without resetting
    });
  });