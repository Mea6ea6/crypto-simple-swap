const modal = document.querySelector("#modal");
const openModal = document.querySelector(".main__mail-button");
const closeModalCancel = document.querySelector(".modal__btn-cancel");
const closeModalAgree = document.querySelector(".modal__btn-paid");
const modalBackground = document.querySelector('.modal__bg')

openModal.addEventListener("click", () => {
  modalBackground.showModal();
  modal.showModal();
});
closeModalCancel.addEventListener("click", () => {
  modalBackground.close();
  modal.close();
});
closeModalAgree.addEventListener("click", () => {
  modalBackground.close();
  modal.close();
});



const waiting = document.querySelector("#waiting");
const openWaiting = document.querySelector(".modal__btn-paid");
const closeWaiting = document.querySelector(".waiting__btn-close");
const waitingBackground = document.querySelector('.waititng__bg')

openWaiting.addEventListener("click", () => {
  waitingBackground.showModal();
  waiting.showModal();
});
closeWaiting.addEventListener("click", () => {
  waitingBackground.close();
  waiting.close();
});