//Cargar el header y el footer en cada página
document.addEventListener("DOMContentLoaded", () => {

  fetch("../COMPONENTS/Header.html")
    .then(res => res.text())
    .then(data => {
      document.getElementById("header").innerHTML = data;
    });

  fetch("../COMPONENTS/Footer.html")
    .then(res => res.text())
    .then(data => {
      document.getElementById("footer").innerHTML = data;
    });

});
