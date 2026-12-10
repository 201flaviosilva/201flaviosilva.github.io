const modal = document.getElementById("modal");

document
  .getElementById("open-modal-btn")
  .addEventListener("click", () => modal.showModal());
document
  .getElementById("close-modal-btn")
  .addEventListener("click", () => modal.close());