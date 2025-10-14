
/*document.addEventListener("DOMContentLoaded", () => {


const map = L.map('contenedor-de-mapa').setView([37.0281, -4.53778], 15);


L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
     maxZoom: 19,
     attribution: '&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors'
}).addTo(map);

L.marker([37.0281, -4.53778])
    .addTo(map)
    .bindPopup("<b>3PrintngD</b><br>Aquí nos encontrarás.")
    .openPopup(); 

});

const negocio = [37.0281, -4.53778];
    L.marker(negocio)
      .addTo(map)
      .bindPopup("<b>3PrintngD</b><br>Aquí nos encontrarás.")
      .openPopup();

    // Obtener ubicación del comprador
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(pos => {
        const comprador = [pos.coords.latitude, pos.coords.longitude];

        // Mostrar marcador del comprador
        L.marker(comprador)
          .addTo(map)
          .bindPopup("Tu ubicación");

        // Mostrar la ruta
        L.Routing.control({
          waypoints: [
            L.latLng(comprador[0], comprador[1]),
            L.latLng(negocio[0], negocio[1])
          ],
          language: 'es',
          routeWhileDragging: false,
          showAlternatives: false,
          createMarker: function() { return null; } // evita duplicar marcadores
        }).addTo(map);

      }, () => {
        alert("No se pudo obtener tu ubicación.");
      });
    } else {
      alert("Tu navegador no soporta geolocalización.");
    }
*/

document.addEventListener("DOMContentLoaded", () => {

    const map = L.map('contenedor-de-mapa').setView([37.0281, -4.53778], 14);

    // Capa base
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>'
    }).addTo(map);

    // Marcador de tu negocio
    const negocio = [37.0281, -4.53778];
    L.marker(negocio)
      .addTo(map)
      .bindPopup("<b>3PrintngD</b><br>Aquí nos encontrarás.")
      .openPopup();

    // Obtener ubicación del comprador
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(pos => {
        const comprador = [pos.coords.latitude, pos.coords.longitude];

        // Mostrar marcador del comprador
        L.marker(comprador)
          .addTo(map)
          .bindPopup("Tu ubicación");

        // Mostrar la ruta
        L.Routing.control({
          waypoints: [
            L.latLng(comprador[0], comprador[1]),
            L.latLng(negocio[0], negocio[1])
          ],
          language: 'es',
          routeWhileDragging: false,
          showAlternatives: false,
          createMarker: function() { return null; } // evita duplicar marcadores
        }).addTo(map);

      }, () => {
        alert("No se pudo obtener tu ubicación.");
      });
    } else {
      alert("Tu navegador no soporta geolocalización.");
    }

  });

  lineOptions: {
  styles: [{color: 'blue', opacity: 0.7, weight: 5}]
}