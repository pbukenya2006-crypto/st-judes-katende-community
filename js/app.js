console.log("ST JUDE'S KATENDE COMMUNITY website loaded successfully!");

document.querySelectorAll('nav a').forEach(link => {
  link.addEventListener('click', () => {
    console.log("Navigating to:", link.textContent);
  });
});
