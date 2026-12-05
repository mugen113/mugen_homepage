// 作品画像の拡大表示

const workImages = document.querySelectorAll(".work-image img");

const modal = document.getElementById("image-modal");

const modalImage = document.getElementById("modal-image");

const modalClose = document.querySelector(".modal-close");

workImages.forEach((img) => {

  img.parentElement.addEventListener("click", () => {

    modalImage.src = img.src;

    modalImage.alt = img.alt;

    modal.classList.add("active");

  });

});

// 閉じるボタン

modalClose.addEventListener("click", () => {

  modal.classList.remove("active");

});

// 背景をクリックして閉じる

modal.addEventListener("click", (event) => {

  if (event.target === modal) {

    modal.classList.remove("active");

  }

});

// ESCキーで閉じる

document.addEventListener("keydown", (event) => {

  if (event.key === "Escape") {

    modal.classList.remove("active");

  }

});

