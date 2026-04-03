window.addEventListener("load", () => {
  setTimeout(() => {
    const home = document.querySelector("#Home");
    const conteiner = document.querySelector("#ConteinerHomeDiv");
        const sobre = document.querySelector("#SobreDivConteinerAll");

    // fade
    conteiner.classList.add("fade-out");

    setTimeout(() => {
      // ESCONDE COMPLETAMENTE
      home.style.visibility = "hidden";
      home.style.position = "absolute";

            // ativa o fade do sobre
      sobre.classList.add("show");

      // scrolla
      document.querySelector("#Sobre").scrollIntoView({
        behavior: "smooth"
      });
    }, 1000);

  }, 1000);
});







function Insta(){
  window.open('https://instagram.com/japatattoo.pb')
}
function Whats(){
  window.open('https://instagram.com/japatattoo.pb')
}