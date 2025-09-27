window.addEventListener('scroll', () => {
  const huella = document.createElement('div');
  huella.classList.add('huella');

  // Posición aleatoria horizontal
  const x = Math.random() * window.innerWidth;
  const y = window.innerHeight - 50;

  huella.style.left = `${x}px`;
  huella.style.top = `${y}px`;

  document.body.appendChild(huella);

  // Eliminar después de 1 segundo
  setTimeout(() => {
    huella.remove();
  }, 1000);
});
document.addEventListener("DOMContentLoaded", () => {
  const servicios = document.querySelectorAll(".servicio");
  const modales = document.querySelectorAll(".modal");
  const botonesCerrar = document.querySelectorAll(".cerrar");

  // Abrir modal
  servicios.forEach(servicio => {
    servicio.addEventListener("click", () => {
      const idModal = servicio.getAttribute("data-modal");
      document.getElementById(idModal).style.display = "block";
    });
  });

  // Cerrar modal al hacer clic en la X
  botonesCerrar.forEach(btn => {
    btn.addEventListener("click", () => {
      btn.closest(".modal").style.display = "none";
    });
  });

  // Cerrar modal al hacer clic fuera del contenido
  window.addEventListener("click", (e) => {
    modales.forEach(modal => {
      if (e.target === modal) {
        modal.style.display = "none";
      }
    });
  });
});

