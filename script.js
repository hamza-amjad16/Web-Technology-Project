document.getElementById("galleryForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("userName").value;
  const image = document.getElementById("imageUrl").value;
  const story = document.getElementById("story").value;

  const card = document.createElement("div");
  card.className = "card";

  card.innerHTML = `
    <img src="${image}" alt="User Image">
    <h3>${name}</h3>
    <p>${story}</p>
  `;

  document.getElementById("galleryList").appendChild(card);
  this.reset();
});
