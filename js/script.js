const scrollButton = document.querySelector(".button-scroll");

window.addEventListener("scroll", function () {
  if (window.scrollY > 300) {
    scrollButton.classList.remove("button-hidden");
  } else {
    scrollButton.classList.add("button-hidden");
  }
});

scrollButton.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});