function toggleInfo(id, btn) {
  const info = document.getElementById(id);
  if (info.style.display === "block") {
    info.style.display = "none";
    btn.textContent = "View";
  } else {
    info.style.display = "block";
    btn.textContent = "Hide";
  }
}