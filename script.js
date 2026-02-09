const factText = document.getElementById("fact");
const button = document.getElementById("btn");

button.addEventListener("click", getCatFact);

function getCatFact() {
  fetch("https://catfact.ninja/fact")
    .then(response => response.json())
    .then(data => {
      factText.innerText = data.fact;
    })
    .catch(error => {
      factText.innerText = "Failed to load cat fact 😿";
    });
}
