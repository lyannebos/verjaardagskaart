const kaart = document.querySelector(".kaart");
const voorkant = document.querySelector(".voorkant");
const sluitKnop = document.querySelector(".sluit-knop");
const geluid = document.querySelector(".geluid");
const confetti = document.querySelector(".confetti");

voorkant.addEventListener("click", openKaart);
sluitKnop.addEventListener("click", sluitKaart);

function openKaart() {
  kaart.classList.add("kaart-open");

  geluid.currentTime = 0;
  geluid.play();

  confetti.classList.add("confetti-aan");
  confetti.dotLottie.setLayout({ fit: "cover", align: [0.5, 0.5] });
  confetti.dotLottie.stop();
  confetti.dotLottie.play();
}

function sluitKaart() {
  kaart.classList.remove("kaart-open");

  confetti.classList.remove("confetti-aan");
  confetti.dotLottie.stop();
}

