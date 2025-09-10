function changeColor() {
  // Array of colors
  const colors = ["#f0f8ff", "#ffe4e1", "#98fb98", "#f5deb3", "#dda0dd", "#ffb6c1"];
  
  // Pick random color
  const randomColor = colors[Math.floor(Math.random() * colors.length)];
  
  // Apply to body
  document.body.style.backgroundColor = randomColor;
}