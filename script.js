


// File Upload Message
document.getElementById("fileUpload").addEventListener("change", function() {
  const file = this.files[0];
  if (file) {
    document.getElementById("fileMessage").textContent = `Uploaded: ${file.name}`;
  }
});

// 🎥 Video Upload Preview
document.getElementById("videoUpload").addEventListener("change", function() {
  const file = this.files[0];
  const video = document.getElementById("lessonVideo");

  if (file) {
    const videoURL = URL.createObjectURL(file);
    video.src = videoURL;
    video.load();
    video.play();
  }
});







