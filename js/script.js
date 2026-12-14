document.addEventListener("DOMContentLoaded", () => {

  // ==================================================
  // CATÁLOGO DE PRODUCTOS EXOTIC-WAY
  // ==================================================

  const productos = [
    {
      id: 1,
      nombre: "Balloon Table",
      categoria: "mesas",
      etiqueta: "Mesas",
      descripcion: "Mesa escultórica con detalles esféricos y una estética ligera.",
      precio: 12500,
      imagen: "img/balloon.jpg",
      insignia: "BEST SELLER"
    },
    {
      id: 2,
      nombre: "Banana Chair",
      categoria: "sillas",
      etiqueta: "Sillas",
      descripcion: "Silla de silueta orgánica que aporta movimiento al espacio.",
      precio: 8900,
      imagen: "img/banana.jpg",
      insignia: "NEW"
    },
    {
      id: 3,
      nombre: "Bzzz Chair",
      categoria: "sillas",
      etiqueta: "Sillas",
      descripcion: "Diseño atrevido con estructura metálica y formas envolventes.",
      precio: 10500,
      imagen: "img/bzzz.jpg",
      insignia: "EXCLUSIVE"
    },
    {
      id: 4,
      nombre: "Ciga Lamp",
      categoria: "iluminacion",
      etiqueta: "Iluminación",
      descripcion: "Lámpara de inspiración industrial con presencia escultórica.",
      precio: 7600,
      imagen: "img/cigalamp.jpg"
    },
    {
      id: 5,
      nombre: "Corcholata",
      categoria: "sillas",
      etiqueta: "Sillas",
      descripcion: "Asiento de diseño experimental con formas divertidas.",
      precio: 6800,
      imagen: "img/corcholata.jpg"
    },
    {
      id: 6,
      nombre: "Dog Table",
      categoria: "mesas",
      etiqueta: "Mesas",
      descripcion: "Mesa baja de formas geométricas y apariencia contemporánea.",
      precio: 11200,
      imagen: "img/dog.jpg"
    },
    {
      id: 7,
      nombre: "Fish Lamp",
      categoria: "iluminacion",
      etiqueta: "Iluminación",
      descripcion: "Lámpara transparente inspirada en las formas del agua.",
      precio: 5900,
      imagen: "img/fish.jpg"
    },
    {
      id: 8,
      nombre: "Flama Chair",
      categoria: "sillas",
      etiqueta: "Sillas",
      descripcion: "Silla con respaldo de líneas curvas inspiradas en una llama.",
      precio: 9800,
      imagen: "img/flama.jpg"
    },
    {
      id: 9,
      nombre: "Hoja Chair",
      categoria: "sillas",
      etiqueta: "Sillas",
      descripcion: "Diseño inspirado en la naturaleza con una silueta fresca.",
      precio: 8500,
      imagen: "img/hoja.jpg"
    },
    {
      id: 10,
      nombre: "Martini Table",
      categoria: "mesas",
      etiqueta: "Mesas",
      descripcion: "Mesa auxiliar con una base elegante y silueta original.",
      precio: 7200,
      imagen: "img/martini.jpg"
    },
    {
      id: 11,
      nombre: "OVNI Chair",
      categoria: "sillas",
      etiqueta: "Sillas",
      descripcion: "Asiento futurista con una estructura inspirada en el espacio.",
      precio: 11900,
      imagen: "img/ovni.jpg"
    },
    {
      id: 12,
      nombre: "Paletas Chair",
      categoria: "sillas",
      etiqueta: "Sillas",
      descripcion: "Silla de colores llamativos y estética divertida.",
      precio: 7900,
      imagen: "img/paletas.jpg"
    },
    {
      id: 13,
      nombre: "Penguin Chair",
      categoria: "sillas",
      etiqueta: "Sillas",
      descripcion: "Silla de formas contrastantes y diseño poco convencional.",
      precio: 9200,
      imagen: "img/penguin.jpg"
    },
    {
      id: 14,
      nombre: "Table Chair",
      categoria: "mesas",
      etiqueta: "Mesas",
      descripcion: "Pieza de líneas minimalistas que combina arte y funcionalidad.",
      precio: 13500,
      imagen: "img/table-chair.jpg"
    },
    {
      id: 15,
      nombre: "Table Hand",
      categoria: "mesas",
      etiqueta: "Mesas",
      descripcion: "Mesa auxiliar con una base escultórica y apariencia original.",
      precio: 10800,
      imagen: "img/table-hand.jpg"
    },
    {
      id: 16,
      nombre: "Tornillo",
      categoria: "mesas",
      etiqueta: "Mesas",
      descripcion: "Mesa auxiliar con una base en espiral que destaca por su forma.",
      precio: 9500,
      imagen: "img/tornillo.jpg"
    },
    {
      id: 17,
      nombre: "Vintage",
      categoria: "especiales",
      etiqueta: "Piezas especiales",
      descripcion: "Pieza decorativa de inspiración retro con detalles de color.",
      precio: 14500,
      imagen: "img/vintage.jpg",
      insignia: "LIMITED EDITION"
    },
    {
      id: 18,
      nombre: "Zoom Chair",
      categoria: "sillas",
      etiqueta: "Sillas",
      descripcion: "Silla de líneas dinámicas que transforma cualquier espacio.",
      precio: 11500,
      imagen: "img/zoom.jpg"
    }
  ];


  //filtro para seleccionar los productos//


  // ==================================================
  // ELEMENTOS DEL DOM
  // ==================================================

  const productosGrid = document.getElementById("productos-grid");

  // ==================================================
  // CONFIGURACIÓN DE LA CUADRÍCULA DE PRODUCTOS
  // ==================================================

  if (productosGrid) {
    productosGrid.style.width = "min(1100px, calc(100% - 2rem))";
    productosGrid.style.margin = "0 auto 4rem";
    productosGrid.style.display = "grid";
    productosGrid.style.gridTemplateColumns = "repeat(auto-fill, minmax(250px, 1fr))";
    productosGrid.style.gap = "1.5rem";
  }

  const categoryButtons = document.querySelectorAll("[data-category]");

  const cartTrigger = document.getElementById("cart-trigger");
  const cartOverlay = document.getElementById("cart-overlay");
  const cartDrawer = document.getElementById("cart-drawer");
  const cartClose = document.getElementById("cart-close");
  const cartItems = document.getElementById("cart-items");
  const cartCount = document.getElementById("cart-count");
  const cartTotal = document.getElementById("cart-total");
  const cartClear = document.getElementById("cart-clear");
  const cartCheckout = document.getElementById("cart-checkout");

  const currencyFormat = new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN"
  });

  let carrito = [];


  // ==================================================
  // VIDEO PRINCIPAL: REPRODUCCIÓN AL PASAR EL CURSOR
  // ==================================================

  const videoCards = document.querySelectorAll("[data-video-card]");

  videoCards.forEach(card => {

    const video = card.querySelector("[data-hover-video]");

    if (!video) return;

    video.muted = true;
    video.loop = true;
    video.playsInline = true;

    // Reproducir al pasar el cursor.
    card.addEventListener("mouseenter", async () => {

      try {
        await video.play();
        card.classList.add("is-playing");
      } catch (error) {
        console.warn("No se pudo reproducir el video:", error);
      }

    });

    // Pausar al retirar el cursor.
    card.addEventListener("mouseleave", () => {

      video.pause();
      video.currentTime = 0;
      card.classList.remove("is-playing");

    });

  });


  // ==================================================
  // MOSTRAR PRODUCTOS
  // ==================================================

  function mostrarProductos(categoria = "todos") {

    if (!productosGrid) return;

    const productosFiltrados = categoria === "todos"
      ? productos
      : productos.filter(producto => producto.categoria === categoria);

    productosGrid.innerHTML = "";

    productosFiltrados.forEach(producto => {

      const tarjeta = document.createElement("article");
      tarjeta.className = "producto-card";

      tarjeta.innerHTML = `
        <div class="producto-card__image">

          ${producto.insignia ? `
            <span class="producto-badge">
              ${producto.insignia}
            </span>
          ` : ""}

          <img
            src="${producto.imagen}"
            alt="${producto.nombre}"
            loading="lazy"
            onerror="this.style.display='none'"
          >
        </div>

        <div class="producto-card__info">
          <span class="producto-card__category">
            ${producto.etiqueta}
          </span>

          <h3>${producto.nombre}</h3>

          <p>${producto.descripcion}</p>

          <div class="producto-card__bottom">
            <strong>${currencyFormat.format(producto.precio)}</strong>

            <button
              class="btn-add-cart"
              type="button"
              data-add-to-cart
              data-id="${producto.id}"
            >
              Agregar al carrito
            </button>
          </div>
        </div>
      `;

      productosGrid.appendChild(tarjeta);
    });

    if (productosFiltrados.length === 0) {
      productosGrid.innerHTML = "<p>No hay productos en esta categoría.</p>";
    }
  }


  // ==================================================
  // FILTROS DE CATEGORÍAS
  // ==================================================

  categoryButtons.forEach(button => {

    button.addEventListener("click", () => {

      const categoria = button.dataset.category;

      categoryButtons.forEach(btn => {
        btn.classList.remove("is-active");
        btn.setAttribute("aria-selected", "false");
      });

      button.classList.add("is-active");
      button.setAttribute("aria-selected", "true");

      mostrarProductos(categoria);
    });
  });


  // ==================================================
  // ABRIR Y CERRAR CARRITO
  // ==================================================

  function abrirCarrito() {

    if (!cartOverlay) return;

    cartOverlay.hidden = false;

    requestAnimationFrame(() => {
      cartOverlay.classList.add("is-open");
      cartDrawer?.classList.add("is-open");
    });

    cartDrawer?.setAttribute("aria-hidden", "false");
    cartTrigger?.setAttribute("aria-expanded", "true");

    document.body.style.overflow = "hidden";

    cartClose?.focus();
  }

  function cerrarCarrito() {

    if (!cartOverlay) return;

    cartOverlay.classList.remove("is-open");
    cartDrawer?.classList.remove("is-open");

    cartDrawer?.setAttribute("aria-hidden", "true");
    cartTrigger?.setAttribute("aria-expanded", "false");

    document.body.style.overflow = "";

    window.setTimeout(() => {
      if (!cartDrawer?.classList.contains("is-open")) {
        cartOverlay.hidden = true;
      }
    }, 300);

    cartTrigger?.focus();
  }

  cartTrigger?.addEventListener("click", abrirCarrito);
  cartClose?.addEventListener("click", cerrarCarrito);

  cartOverlay?.addEventListener("click", event => {
    if (event.target === cartOverlay) {
      cerrarCarrito();
    }
  });


  // ==================================================
  // AGREGAR PRODUCTOS AL CARRITO
  // ==================================================

  function agregarAlCarrito(id) {

    const producto = productos.find(p => p.id === id);

    if (!producto) return;

    const productoExistente = carrito.find(p => p.id === id);

    if (productoExistente) {
      productoExistente.cantidad++;
    } else {
      carrito.push({
        ...producto,
        cantidad: 1
      });
    }

    actualizarCarrito();
    abrirCarrito();
  }

  productosGrid?.addEventListener("click", event => {

    const boton = event.target.closest("[data-add-to-cart]");

    if (!boton) return;

    const id = Number(boton.dataset.id);

    agregarAlCarrito(id);
  });


  // ==================================================
  // ACTUALIZAR CONTENIDO DEL CARRITO
  // ==================================================

  function actualizarCarrito() {

    if (!cartItems) return;

    cartItems.innerHTML = "";

    const cantidadTotal = carrito.reduce(
      (total, producto) => total + producto.cantidad,
      0
    );

    const precioTotal = carrito.reduce(
      (total, producto) => total + producto.precio * producto.cantidad,
      0
    );

    if (cartCount) {
      cartCount.textContent = cantidadTotal;
    }

    if (cartTotal) {
      cartTotal.textContent = currencyFormat.format(precioTotal);
    }

    if (carrito.length === 0) {

      cartItems.innerHTML = `
        <p class="cart-empty">
          Tu carrito está vacío. Agrega productos desde el menú.
        </p>
      `;

      return;
    }

    carrito.forEach(producto => {

      const item = document.createElement("div");
      item.className = "cart-item";

      item.innerHTML = `
        <div class="cart-item-info">
          <h3>${producto.nombre}</h3>
          <p>${currencyFormat.format(producto.precio)}</p>
        </div>

        <div class="cart-quantity">
          <button
            type="button"
            data-action="restar"
            data-id="${producto.id}"
            aria-label="Quitar una unidad"
          >−</button>

          <span>${producto.cantidad}</span>

          <button
            type="button"
            data-action="sumar"
            data-id="${producto.id}"
            aria-label="Agregar una unidad"
          >+</button>
        </div>

        <button
          class="cart-remove"
          type="button"
          data-action="eliminar"
          data-id="${producto.id}"
        >
          Eliminar
        </button>
      `;

      cartItems.appendChild(item);
    });
  }


  // ==================================================
  // MODIFICAR CANTIDADES Y ELIMINAR PRODUCTOS
  // ==================================================

  cartItems?.addEventListener("click", event => {

    const boton = event.target.closest("[data-action]");

    if (!boton) return;

    const id = Number(boton.dataset.id);
    const accion = boton.dataset.action;

    const producto = carrito.find(p => p.id === id);

    if (!producto) return;

    if (accion === "sumar") {
      producto.cantidad++;
    }

    if (accion === "restar") {
      producto.cantidad--;

      if (producto.cantidad <= 0) {
        carrito = carrito.filter(p => p.id !== id);
      }
    }

    if (accion === "eliminar") {
      carrito = carrito.filter(p => p.id !== id);
    }

    actualizarCarrito();
  });


  // ==================================================
  // VACIAR CARRITO
  // ==================================================

  cartClear?.addEventListener("click", () => {

    carrito = [];

    actualizarCarrito();
  });


  // ==================================================
  // FINALIZAR PEDIDO
  // ==================================================

  cartCheckout?.addEventListener("click", () => {

    if (carrito.length === 0) {
      alert("Tu carrito está vacío. Agrega algún producto primero.");
      return;
    }

    const resumen = carrito.map(producto =>
      `${producto.nombre} x${producto.cantidad}`
    ).join("\n");

    const total = carrito.reduce(
      (suma, producto) => suma + producto.precio * producto.cantidad,
      0
    );

    alert(
      `RESUMEN DE TU PEDIDO\n\n${resumen}\n\nTotal: ${currencyFormat.format(total)}\n\n¡Gracias por elegir EXOTIC-WAY!`
    );
  });


  // ==================================================
  // MENÚ PARA DISPOSITIVOS MÓVILES
  // ==================================================

  const menuToggle = document.querySelector(".menu-toggle");
  const mobileNav = document.getElementById("menu-principal");

  menuToggle?.addEventListener("click", () => {

    const abierto = menuToggle.getAttribute("aria-expanded") === "true";

    menuToggle.setAttribute("aria-expanded", String(!abierto));
    menuToggle.classList.toggle("is-open", !abierto);

    if (mobileNav) {
      mobileNav.hidden = abierto;
    }
  });

  mobileNav?.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {
      mobileNav.hidden = true;
      menuToggle?.setAttribute("aria-expanded", "false");
      menuToggle?.classList.remove("is-open");
    });
  });


  // ==================================================
  // CERRAR CON LA TECLA ESCAPE
  // ==================================================

  document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

      if (cartOverlay && !cartOverlay.hidden) {
        cerrarCarrito();
      }

      if (mobileNav && !mobileNav.hidden) {
        mobileNav.hidden = true;
        menuToggle?.setAttribute("aria-expanded", "false");
        menuToggle?.classList.remove("is-open");
      }
    }
  });


  // ==================================================
  // FORMULARIO DEL NEWSLETTER
  // ==================================================

  const subscribeForm = document.getElementById("subscribeForm");
  const formMessage = document.getElementById("formMessage");

  subscribeForm?.addEventListener("submit", event => {

    event.preventDefault();

    if (!subscribeForm.checkValidity()) {
      subscribeForm.reportValidity();
      return;
    }

    if (formMessage) {
      formMessage.textContent = "¡Gracias por suscribirte a EXOTIC-WAY!";
    }

    subscribeForm.reset();
  });


  // ==================================================
  // AÑO AUTOMÁTICO DEL FOOTER
  // ==================================================

  const anio = document.getElementById("anio");

  if (anio) {
    anio.textContent = new Date().getFullYear();
  }


  // ==================================================
  // INICIAR CATÁLOGO Y CARRITO
  // ==================================================

  mostrarProductos("todos");
  actualizarCarrito();

});