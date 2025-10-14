 document.addEventListener("DOMContentLoaded", () => {
  const contenedor = document.querySelector(".container4");

  fetch("./noticias.xml")
    .then(response => {
      if (!response.ok) throw new Error("No se pudo cargar el archivo XML.");
      return response.text();
    })
    .then(data => {
      const parser = new DOMParser();
      const xml = parser.parseFromString(data, "application/xml");
      const noticias = xml.getElementsByTagName("noticia");

      // Crear contenedor visual
      const lista = document.createElement("div");
      lista.classList.add("lista-noticias");

      for (let noticia of noticias) {
        const titulo = noticia.getElementsByTagName("titulo")[0].textContent;
        const descripcion = noticia.getElementsByTagName("descripcion")[0].textContent;
        const fecha = noticia.getElementsByTagName("fecha")[0].textContent;
        const fuente = noticia.getElementsByTagName("fuente")[0].textContent;

        const card = document.createElement("article");
        card.classList.add("noticia");

        card.innerHTML = `
          <h4>${titulo}</h4>
          <p>${descripcion}</p>
          <small><b>Fecha:</b> ${fecha}</small><br>
          <a href="${fuente}" target="_blank" rel="noopener noreferrer">Leer más</a>
        `;

        lista.appendChild(card);
      }

      contenedor.appendChild(lista);
    })
    .catch(err => {
      console.error(err);
      contenedor.innerHTML += "<p>No se pudieron cargar las noticias.</p>";
    });
});

