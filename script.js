// ================= CONFIG =================
const ADMINS = ["yesid"]; // admins en minúscula
const REGALO_LIBRE = "Gift Card (Tarjeta de regalo)";

const sectores = [
  {
    nombre: "🚼 Muebles y Transporte",
    regalos: [
      "Coche de paseo / Silla para auto",
      "Cuna o Moisés",
      "Cambiador de pañales",
      "Hamaca o columpio para bebé",
      "Monitor de bebé",
      "Trona (silla para comer)"
    ]
  },
  {
    nombre: "🧼 Ropa y Cuidado Diario",
    regalos: [
      "Pañales (diferentes tallas)",
      "Toallitas húmedas",
      "Bodies de algodón",
      "Mamelucos y pijamas",
      "Gorros, calcetines y guantes",
      "Kit de aseo (cortauñas, cepillo, termómetro)",
      "Cremas y aceites para bebé"
    ]
  },
  {
    nombre: "🎒 Accesorios Prácticos",
    regalos: [
      "Pañalera (bolsa de pañales)",
      "Fular o mochila ergonómica",
      "Baberos",
      "Paños de eructar",
      "Mantas suaves",
      "Toallas de baño con capucha"
    ]
  },
  {
    nombre: "🧸 Juguetes y Estimulación",
    regalos: [
      "Móvil musical para cuna",
      "Gimnasio o tapete de actividades",
      "Sonajeros",
      "Mordedores",
      "Libros de tela",
      "Libros para el baño"
    ]
  },
  {
    nombre: "🤱 Lactancia y Mamá",
    regalos: [
      "Extractor de leche",
      "Cojín de lactancia",
      "Gift Card (Tarjeta de regalo)"
    ]
  }
];
let usuario = "";
let estado = JSON.parse(localStorage.getItem("estadoRegalos")) || {};

// ================= LOGIN =================
function login() {
  const nombre = document.getElementById("nombreInput").value.trim();

  if (!nombre) {
    alert("Ingresa tu nombre");
    return;
  }

  usuario = nombre;
  localStorage.setItem("usuario", usuario);

  // 🎀 Mensaje bienvenida
  const mensaje = document.getElementById("mensaje-bienvenida");
  const texto = document.getElementById("texto-bienvenida");

  texto.innerHTML = `Bienvenido/a <strong>${usuario}</strong> 💖`;
  mensaje.classList.remove("hidden");

  setTimeout(() => {
    mensaje.classList.add("show");
  }, 50);

  // ⏳ Esperar animación antes de entrar
  setTimeout(() => {
    mensaje.classList.remove("show");

    setTimeout(() => {
      mensaje.classList.add("hidden");

      document.getElementById("nombreUsuario").innerText = usuario;

      // Ocultar login
      document.getElementById("login-container").style.display = "none";
      document.getElementById("panel-container").classList.remove("hidden");

      // Quitar fondo login
      document.body.classList.remove("login");

      // Admin
      if (ADMINS.includes(usuario.toLowerCase())) {
        document.getElementById("panel-admin").classList.remove("hidden");
      } else {
        document.getElementById("panel-admin").classList.add("hidden");
      }

      mostrarRegalos();

    }, 300);
  }, 1400);
}
// ================= CERRAR SESIÓN =================
function cerrarSesion() {
  localStorage.removeItem("usuario");
  location.reload();
}

// ================= MOSTRAR REGALOS =================
function mostrarRegalos() {
  const contenedor = document.getElementById("lista-regalos");
  contenedor.innerHTML = "";

  sectores.forEach((sector, i) => {
    // TÍTULO DEL SECTOR
    const titulo = document.createElement("h3");
    titulo.className = "sector-titulo";
    titulo.textContent = sector.nombre;
    contenedor.appendChild(titulo);

    // CONTENEDOR DE TARJETAS
    const grid = document.createElement("div");
    grid.className = "regalos-grid";

    sector.regalos.forEach((regalo, j) => {
      const clave = `${i}-${j}`;
      const card = document.createElement("div");
      card.className = "regalo-card";

      // 🎁 GIFT CARD SIEMPRE DISPONIBLE
      if (regalo === REGALO_LIBRE) {
        card.classList.add("giftcard");
        card.innerHTML = `
          <h4>${regalo}</h4>
          <p>Siempre disponible</p>
          <button onclick="alert('🎉 ¡Gracias por regalar una Gift Card!')">
            Elegir
          </button>
        `;
        grid.appendChild(card);
        return;
      }

      // REGALO ESCOGIDO
      if (estado[clave]) {
        card.classList.add("ocupado");

        if (estado[clave] === usuario) {
          card.innerHTML = `
            <h4>${regalo}</h4>
            <p>Elegido por ti</p>
            <button onclick="quitar('${clave}')">Quitar</button>
          `;
        } else {
          card.innerHTML = `
            <h4>${regalo}</h4>
            <p>Elegido por ${estado[clave]}</p>
          `;
        }
      } else {
        // DISPONIBLE
        card.innerHTML = `
          <h4>${regalo}</h4>
          <button onclick="elegir('${clave}')">Elegir</button>
        `;
      }

      grid.appendChild(card);
    });

    contenedor.appendChild(grid);
  });

  if (ADMINS.includes(usuario.toLowerCase())) {
    mostrarPanelAdmin();
  }
}

// ================= ACCIONES =================
function elegir(clave) {
  estado[clave] = usuario;
  localStorage.setItem("estadoRegalos", JSON.stringify(estado));

  // Obtener nombre del regalo desde la clave
  const [i, j] = clave.split("-");
  const regaloElegido = sectores[i].regalos[j];

  mostrarRegalos();

  // 🎉 Mostrar mensaje de agradecimiento
  setTimeout(() => {
    document.getElementById("texto-gracias").innerHTML =
      `<strong>${usuario}</strong>, gracias por regalar:<br>
       <strong>${regaloElegido}</strong> 💖`;

    document.getElementById("mensaje-gracias").classList.remove("hidden");
  }, 150);
}
// ================= PANEL ADMIN =================
function mostrarPanelAdmin() {
  const disponibles = document.getElementById("admin-disponibles");
  const escogidos = document.getElementById("admin-escogidos");

  disponibles.innerHTML = "";
  escogidos.innerHTML = "";

  sectores.forEach((sector, i) => {
    sector.regalos.forEach((regalo, j) => {
      const clave = `${i}-${j}`;

      if (estado[clave]) {
        const li = document.createElement("li");
        li.innerHTML = `
          ${regalo}
          <span class="badge-user">${estado[clave]}</span>
        `;
        escogidos.appendChild(li);
      } else {
        const li = document.createElement("li");
        li.textContent = regalo;
        disponibles.appendChild(li);
      }
    });
  });

  if (!disponibles.children.length) {
    disponibles.innerHTML = "<li>No hay disponibles</li>";
  }

  if (!escogidos.children.length) {
    escogidos.innerHTML = "<li>Nadie ha escogido regalos</li>";
  }
}

// ================= AUTO LOGIN =================
const guardado = localStorage.getItem("usuario");
if (guardado) {
  usuario = guardado;

  document.getElementById("login-container").style.display = "none";
  document.getElementById("panel-container").classList.remove("hidden");
  document.body.classList.remove("login");

  document.getElementById("nombreUsuario").innerText = usuario;

  if (ADMINS.includes(usuario.toLowerCase())) {
    document.getElementById("panel-admin").classList.remove("hidden");
  }

  mostrarRegalos();
}

// ================= ADMIN: LIBERAR TODO =================
function liberarTodo() {
  if (!ADMINS.includes(usuario.toLowerCase())) {
    alert("No tienes permisos");
    return;
  }

  const confirmar = confirm(
    "⚠️ Esto eliminará TODAS las selecciones.\n\n¿Deseas continuar?"
  );

  if (!confirmar) return;

  estado = {};
  localStorage.removeItem("estadoRegalos");

  mostrarRegalos();
  alert("✅ Todos los regalos fueron liberados");
}

function cerrarMensaje() {
  document.getElementById("mensaje-gracias").classList.add("hidden");

  document
    .querySelectorAll(".regalo-card")
    .forEach(card => card.classList.remove("seleccionado"));
}

function quitar(clave) {
  // Solo permite quitar si el regalo fue elegido por el usuario actual
  if (estado[clave] === usuario) {
    delete estado[clave]; // elimina del estado
    localStorage.setItem("estadoRegalos", JSON.stringify(estado));
    mostrarRegalos(); // refresca la lista
  } else {
    alert("No puedes quitar un regalo que no elegiste");
  }
}
