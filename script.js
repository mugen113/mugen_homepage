

// 作品画像の拡大表示

const workImages = document.querySelectorAll(".work-image img");

const modal = document.getElementById("image-modal");

const modalImage = document.getElementById("modal-image");

const modalClose = document.querySelector(".modal-close");

// 画像をクリックしたとき

workImages.forEach((img) => {

  const button = img.closest(".work-image");

  button.addEventListener("click", () => {

    modalImage.src = img.src;

    modalImage.alt = img.alt;

    modal.showModal();

  });

});

// 閉じるボタン

modalClose.addEventListener("click", () => {

  modal.close();

});

// 背景をクリックして閉じる

modal.addEventListener("click", (event) => {

  if (event.target === modal) {

    modal.close();

  }

});

// ESCキーで閉じる

document.addEventListener("keydown", (event) => {

  if (event.key === "Escape" && modal.open) {

    modal.close();

  }

});

// スマホメニューの開閉

const menuToggle = document.querySelector(".menu-toggle");

const globalNav = document.querySelector(".global-nav");

menuToggle.addEventListener("click", () => {
  

  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";

  menuToggle.setAttribute("aria-expanded", !isOpen);

  globalNav.classList.toggle("is-open");
  
alert(globalNav.className);
  
});

// メニューを選択したら閉じる

globalNav.querySelectorAll("a").forEach((link) => {

  link.addEventListener("click", () => {

    menuToggle.setAttribute("aria-expanded", "false");

    globalNav.classList.remove("is-open");

  });

});
