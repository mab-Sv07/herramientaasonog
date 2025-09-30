async function loadHTML(id, file) {
  const res = await fetch(file);
  const html = await res.text();
  document.getElementById(id).innerHTML = html;
}

// Cargar componentes
loadHTML("navbar", "components/navbar.html");
loadHTML("footer", "components/footer.html");
loadHTML("sidebar", "components/sidebar.html");