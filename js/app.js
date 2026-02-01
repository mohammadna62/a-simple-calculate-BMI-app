const calculateButton = document.querySelector(".calculate-button");
const modalScreen = document.querySelector(".modal-screen");
const closeXBtn = document.querySelector(".close-x-btn");
const closeElem = document.querySelector(".close");
const height = document.querySelector("#height");
const weight = document.querySelector("#weight");
const result = document.querySelector(".result");
const statusElem = document.querySelector(".status");
const continueBtn = document.querySelector(".continue");



//* <-------------------- function Area --------------------->

function showModal() {
  modalScreen.classList.remove("hidden");
}

function closeModal() {
  modalScreen.classList.add("hidden");
  height.value = "";
  weight.value = "";
}

function countBMI() {
  let heightNumber = +height.value;
  let weightNumber = +weight.value;
  let bmi = weightNumber / heightNumber ** 2;
  bmi = bmi.toFixed(1);
  result.innerHTML = bmi;
  showModal();

  if (bmi < 18.5) {
    statusElem.innerHTML = "کمبود وزن";
    statusElem.classList.add("not-bad");
    result.classList.add("not-bad");
  } else if (bmi >= 18.5 && bmi <= 24.9) {
    statusElem.innerHTML = " وزن مناسب";
    statusElem.classList.add("good");
    result.classList.add("good");
  } else {
    statusElem.innerHTML = "اضافه وزن";
    statusElem.classList.add("bad");
    result.classList.add("bad");
  }
}
//?<----------------Add Event---------------->
calculateButton.addEventListener("click", countBMI);
closeXBtn.addEventListener("click", closeModal);
closeElem.addEventListener("click", closeModal);
continueBtn.addEventListener("click", closeModal);