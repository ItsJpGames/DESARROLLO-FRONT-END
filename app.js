// ==========================================================
// TECHNO MANIA - app.js
// ==========================================================

// ---------- Utilidades ----------
function crear(etiqueta, texto, clase) {
    const nodo = document.createElement(etiqueta);
    if (texto) nodo.textContent = texto; // textContent: nunca interpreta HTML
    if (clase) nodo.className = clase;
    return nodo;
}

function mostrarMensaje(contenedor, tipo, texto) {
    contenedor.className = tipo === "error" ? "alerta-error" : "alerta-exito";
    contenedor.textContent = texto;
}

function limpiarMensaje(contenedor) {
    contenedor.className = "";
    contenedor.replaceChildren();
}

const esCorreoValido = (c) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c);
const esTelefonoValido = (t) => /^9\d{8}$/.test(t);

// ---------- Sesión y Usuarios (localStorage) ----------
function leerUsuarios() {
    try {
        return JSON.parse(localStorage.getItem("usuarios")) || [];
    } catch {
        return [];
    }
}

function guardarUsuarios(usuarios) {
    try {
        localStorage.setItem("usuarios", JSON.stringify(usuarios));
    } catch {}
}

function leerSesion() {
    try {
        return JSON.parse(localStorage.getItem("sesionActiva")) || null;
    } catch {
        return null;
    }
}

function guardarSesion(usuario) {
    try {
        if (usuario) localStorage.setItem("sesionActiva", JSON.stringify(usuario));
        else localStorage.removeItem("sesionActiva");
    } catch {}
}

// ---------- Header ----------
const header = document.getElementById("daHeader");
if (header) {
    const sesion = leerSesion();
    const primerNombre = sesion ? sesion.nombre.split(" ")[0] : "";

    header.innerHTML = `
        <a href="index.html" class="logo-link">
            <img class="logo" src="productos/logo.png" alt="Logo de TECHNO MANIA">
        </a>

        <nav>
            <a href="index.html">Inicio</a>
            <a href="productos.html">Productos</a>
            <a href="registro.html">${sesion ? "Mi cuenta" : "Registro"}</a>
            <a href="contacto.html">Contacto</a>
            <a href="carrito.html" class="carrito" aria-label="Ver carrito de compras">
                <img src="productos/carrito.png" alt="" width="32" height="32">
                <span id="carritoCantidad">0</span>
            </a>
            ${sesion ? `<span class="usuario-sesion">Hola, ${primerNombre} <button type="button" id="btnCerrarSesion" class="btn-salir">Salir</button></span>` : ""}
        </nav>
    `;

    const actual = location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll("nav a").forEach((a) => {
        if (a.getAttribute("href") === actual) a.setAttribute("aria-current", "page");
    });

    const btnCerrarSesion = document.getElementById("btnCerrarSesion");
    if (btnCerrarSesion) {
        btnCerrarSesion.addEventListener("click", () => {
            guardarSesion(null);
            location.reload();
        });
    }
}

// ---------- Footer ----------
const footer = document.getElementById("daFooter");
if (footer) {
    footer.innerHTML = `
        <div class="footer-contenido">
            <div class="footer-bloque">
                <h2>TECHNO MANIA</h2>
                <p>Todo en productos electrónicos y mucho más.</p>
            </div>

            <nav class="footer-bloque" aria-label="Enlaces del pie de página">
                <h2>Enlaces:</h2>
                <ul>
                    <li><a href="index.html">Inicio</a></li>
                    <li><a href="productos.html">Productos</a></li>
                    <li><a href="registro.html">Registro</a></li>
                    <li><a href="contacto.html">Contacto</a></li>
                    <li><a href="carrito.html">Carrito</a></li>
                </ul>
            </nav>

            <div class="footer-bloque">
                <h2>Contáctanos</h2>
                <ul>
                    <li><a href="https://wa.me/51987654321" target="_blank" rel="noopener noreferrer">WhatsApp: 987 987 987</a></li>
                    <li><a href="mailto:contacto@technomania.pe">contacto@technomania.pe</a></li>
                    <li>Lima, Perú</li>
                    <li>Lun a Sáb: 9:00 a.m. - 7:00 p.m.</li>
                </ul>
            </div>
        </div>

        <p class="footer-copy">© ${new Date().getFullYear()} ItsJpG Industries. Todos los derechos reservados.</p>
    `;
}

// ---------- Productos (una sola fuente de datos) ----------
const PRODUCTOS = [
    { id: 1, nombre: "Smartphone SAMSUNG Galaxy A27", detalle: '6GB + 128GB, negro, pantalla de 6.7" 5G', precio: 1199.00, img: "productos/samsung.webp", alt: "Smartphone Samsung Galaxy A27 negro", destacado: true },
    { id: 2, nombre: "Tablet Lenovo M11", detalle: "8GB + 128GB, WiFi, con teclado rosa y lápiz táctil", precio: 1079.00, img: "productos/tablet.webp", alt: "Tablet Lenovo M11 con teclado y lápiz táctil", destacado: true },
    { id: 3, nombre: "Auriculares Bluetooth 5.3", detalle: "Gamer Sport MZ C-2237, sonido estéreo", precio: 25.90, img: "productos/headset.webp", alt: "Auriculares Bluetooth 5.3 estilo gamer", destacado: true },
    { id: 4, nombre: "Predator Gaming X", detalle: "Laptop gamer", precio: 1299.99, img: "productos/producto2.webp", alt: "Laptop gamer Predator Gaming X" },
    { id: 5, nombre: "SoundWave Pro", detalle: "Auriculares inalámbricos", precio: 89.99, img: "productos/producto3.webp", alt: "Auriculares inalámbricos SoundWave Pro" },
    { id: 6, nombre: "MechaType RGB", detalle: "Teclado mecánico", precio: 69.99, img: "productos/producto4.webp", alt: "Teclado mecánico MechaType RGB" },
    { id: 7, nombre: "Phantom Mouse X", detalle: "Mouse gamer", precio: 39.99, img: "productos/producto5.webp", alt: "Mouse gamer Phantom Mouse X" },
    { id: 8, nombre: "Vision Ultra 27", detalle: "Monitor de alta resolución", precio: 349.99, img: "productos/producto6.webp", alt: "Monitor Vision Ultra 27" },
    { id: 9, nombre: "TabMaster Air", detalle: "Tableta digital", precio: 429.99, img: "productos/producto7.webp", alt: "Tablet TabMaster Air" },
    { id: 10, nombre: "GameCore Wireless", detalle: "Control inalámbrico", precio: 59.99, img: "productos/producto8.webp", alt: "Control inalámbrico GameCore Wireless" },
    { id: 11, nombre: "FlashDrive Ultra 128GB", detalle: "Memoria USB", precio: 19.99, img: "productos/producto9.webp", alt: "Memoria USB FlashDrive Ultra de 128 GB" }
];

const formatoPrecio = (n) =>
    "S/ " + n.toLocaleString("es-PE", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

function crearTarjeta(p, modo) {
    const tarjeta = crear("article", "", "producto-box");

    const img = document.createElement("img");
    img.src = p.img;
    img.alt = p.alt;
    img.width = 300;
    img.height = 300;
    img.loading = "lazy";

    tarjeta.append(img, crear("h3", p.nombre), crear("p", p.detalle), crear("p", formatoPrecio(p.precio), "precio"));

    if (modo === "comprar") {
        const boton = crear("button", "Comprar", "boton");
        boton.type = "button";
        boton.dataset.id = p.id;
        tarjeta.append(boton);
    } else {
        const enlace = crear("a", "Ver producto", "boton");
        enlace.href = "productos.html";
        tarjeta.append(enlace);
    }
    return tarjeta;
}

// ---------- Página de productos ----------
const listaDestacados = document.getElementById("listaDestacados");
if (listaDestacados) {
    listaDestacados.append(...PRODUCTOS.filter((p) => p.destacado).map((p) => crearTarjeta(p, "ver")));
}

const listaProductos = document.getElementById("listaProductos");
if (listaProductos) {
    listaProductos.append(...PRODUCTOS.map((p) => crearTarjeta(p, "comprar")));
}

// ---------- Carrito ----------
function leerCarrito() {
    try {
        return JSON.parse(localStorage.getItem("carrito")) || [];
    } catch {
        return [];
    }
}

function guardarCarrito(carrito) {
    try {
        localStorage.setItem("carrito", JSON.stringify(carrito));
    } catch {}
}

let carrito = leerCarrito();

function actualizarContador() {
    const contador = document.getElementById("carritoCantidad");
    if (contador) contador.textContent = carrito.length;
}
actualizarContador();

const avisoCarrito = document.getElementById("avisoCarrito");
if (listaProductos) {
    listaProductos.addEventListener("click", (e) => {
        const boton = e.target.closest("button[data-id]");
        if (!boton) return;

        const producto = PRODUCTOS.find((p) => p.id === Number(boton.dataset.id));
        if (!producto) return;

        carrito.push(producto.id);
        guardarCarrito(carrito);
        actualizarContador();
        if (avisoCarrito) mostrarMensaje(avisoCarrito, "exito", `${producto.nombre} se agregó al carrito.`);
    });
}

// ---------- Página del carrito ----------
const listaCarrito = document.getElementById("listaCarrito");
const resumenCarrito = document.getElementById("resumenCarrito");

function contarProductos() {
    const mapa = new Map();
    carrito.forEach((id) => mapa.set(id, (mapa.get(id) || 0) + 1));
    return [...mapa]
        .map(([id, cantidad]) => ({ producto: PRODUCTOS.find((p) => p.id === id), cantidad }))
        .filter((linea) => linea.producto);
}

function crearBotonCarrito(texto, accion, id, etiqueta, clase) {
    const boton = crear("button", texto, clase);
    boton.type = "button";
    boton.dataset.accion = accion;
    boton.dataset.id = id;
    boton.setAttribute("aria-label", etiqueta);
    return boton;
}

function crearFila({ producto: p, cantidad }) {
    const fila = crear("article", "", "carrito-item");

    const img = document.createElement("img");
    img.src = p.img;
    img.alt = p.alt;
    img.width = 80;
    img.height = 80;

    const info = crear("div");
    info.append(crear("h2", p.nombre), crear("p", formatoPrecio(p.precio) + " c/u", "carrito-unitario"));

    const cantidadCaja = crear("div", "", "cantidad");
    cantidadCaja.append(
        crearBotonCarrito("−", "menos", p.id, `Quitar una unidad de ${p.nombre}`),
        crear("span", String(cantidad)),
        crearBotonCarrito("+", "mas", p.id, `Agregar una unidad de ${p.nombre}`)
    );

    const controles = crear("div", "", "carrito-controles");
    controles.append(
        cantidadCaja,
        crear("strong", formatoPrecio(p.precio * cantidad)),
        crearBotonCarrito("Quitar", "quitar", p.id, `Quitar ${p.nombre} del carrito`, "btn-texto")
    );

    fila.append(img, info, controles);
    return fila;
}

function renderCarrito() {
    const lineas = contarProductos();
    const sesion = leerSesion();
    const datosCliente = document.getElementById("datosClientePedido");
    const btnFinalizar = document.getElementById("finalizarCompra");
    listaCarrito.replaceChildren();

    if (lineas.length === 0) {
        const vacio = crear("div", "", "carrito-vacio");
        const enlace = crear("a", "Ver productos", "boton");
        enlace.href = "productos.html";
        vacio.append(crear("p", "Tu carrito está vacío."), enlace);
        listaCarrito.append(vacio);
        resumenCarrito.hidden = true;
        return;
    }

    listaCarrito.append(...lineas.map(crearFila));
    const total = lineas.reduce((suma, l) => suma + l.producto.precio * l.cantidad, 0);
    document.getElementById("carritoTotal").textContent = formatoPrecio(total);

    if (datosCliente && btnFinalizar) {
        if (sesion) {
            datosCliente.className = "cliente-pedido-box";
            datosCliente.replaceChildren(
                crear("strong", "Datos del cliente para el pedido:"),
                crear("p", `Nombre: ${sesion.nombre}`),
                crear("p", `Correo: ${sesion.correo} | Celular: ${sesion.numero}`)
            );
            btnFinalizar.textContent = "Finalizar compra";
        } else {
            datosCliente.className = "cliente-pedido-box sin-sesion";
            datosCliente.replaceChildren(
                crear("strong", "Inicia sesión o regístrate para comprar"),
                crear("p", "Para registrar tu pedido necesitamos tus datos de cliente.")
            );
            btnFinalizar.textContent = "Ir a iniciar sesión / registrarme";
        }
    }

    resumenCarrito.hidden = false;
}

// ---------- Página del carrito: eventos ----------
if (listaCarrito) {
    renderCarrito();

    listaCarrito.addEventListener("click", (e) => {
        const boton = e.target.closest("button[data-accion]");
        if (!boton) return;

        const id = Number(boton.dataset.id);
        const accion = boton.dataset.accion;

        if (accion === "mas") {
            carrito.push(id);
        } else if (accion === "menos") {
            const posicion = carrito.indexOf(id);
            if (posicion !== -1) carrito.splice(posicion, 1);
        } else if (accion === "quitar") {
            carrito = carrito.filter((x) => x !== id);
        }

        guardarCarrito(carrito);
        actualizarContador();
        limpiarMensaje(avisoCarrito);
        renderCarrito();

        const mismo = listaCarrito.querySelector(`button[data-accion="${accion}"][data-id="${id}"]`);
        if (mismo) mismo.focus();
    });

    document.getElementById("vaciarCarrito").addEventListener("click", () => {
        carrito = [];
        guardarCarrito(carrito);
        actualizarContador();
        limpiarMensaje(avisoCarrito);
        renderCarrito();
    });

    document.getElementById("finalizarCompra").addEventListener("click", () => {
        const sesion = leerSesion();

        if (!sesion) {
            sessionStorage.setItem("volverAlCarrito", "true");
            location.href = "registro.html";
            return;
        }

        const totalTexto = document.getElementById("carritoTotal").textContent;
        carrito = [];
        guardarCarrito(carrito);
        actualizarContador();
        renderCarrito();

        mostrarMensaje(
            avisoCarrito,
            "exito",
            `¡Pedido registrado a nombre de ${sesion.nombre} (${sesion.correo}) por ${totalTexto}! Nos comunicaremos al ${sesion.numero}.`
        );
    });
}

// ---------- Contacto ----------
const formularioContacto = document.getElementById("formularioContacto");
const mensajeContacto = document.getElementById("mensajeContacto");

if (formularioContacto) {
    formularioContacto.addEventListener("input", () => limpiarMensaje(mensajeContacto));

    formularioContacto.addEventListener("submit", (e) => {
        e.preventDefault();

        const nombre = document.getElementById("nombreContacto").value.trim();
        const correo = document.getElementById("correoContacto").value.trim();
        const mensaje = document.getElementById("mensajeConsulta").value.trim();

        if (!nombre || !correo || !mensaje) {
            mostrarMensaje(mensajeContacto, "error", "⚠️ Por favor, completa todos los campos.");
            return;
        }
        if (!esCorreoValido(correo)) {
            mostrarMensaje(mensajeContacto, "error", "⚠️ Ingresa un correo válido, por ejemplo juan@ejemplo.com.");
            return;
        }
        if (mensaje.length < 10) {
            mostrarMensaje(mensajeContacto, "error", "⚠️ Cuéntanos un poco más: el mensaje debe tener al menos 10 caracteres.");
            return;
        }

        mostrarMensaje(mensajeContacto, "exito", "¡Gracias por escribirnos! Tu mensaje fue recibido (versión de prueba: aún no se envía a ningún servidor).");
        formularioContacto.reset();
    });
}

// ---------- Registro e Inicio de Sesión ----------
const formularioRegistro = document.getElementById("formularioRegistro");
const formularioLogin = document.getElementById("formularioLogin");
const mensajeFormulario = document.getElementById("mensajeFormulario");
const tabRegistro = document.getElementById("tabRegistro");
const tabLogin = document.getElementById("tabLogin");
const panelRegistro = document.getElementById("panelRegistro");
const panelLogin = document.getElementById("panelLogin");

if (tabRegistro && tabLogin && panelRegistro && panelLogin) {
    tabRegistro.addEventListener("click", () => {
        tabRegistro.classList.add("activo");
        tabLogin.classList.remove("activo");
        panelRegistro.hidden = false;
        panelLogin.hidden = true;
        limpiarMensaje(mensajeFormulario);
    });

    tabLogin.addEventListener("click", () => {
        tabLogin.classList.add("activo");
        tabRegistro.classList.remove("activo");
        panelLogin.hidden = false;
        panelRegistro.hidden = true;
        limpiarMensaje(mensajeFormulario);
    });
}

if (formularioRegistro) {
    const campoNumero = document.getElementById("numero");
    const campoPassword = document.getElementById("password");

    campoNumero.addEventListener("input", () => {
        campoNumero.value = campoNumero.value.replace(/\D/g, "");
    });

    formularioRegistro.addEventListener("input", () => limpiarMensaje(mensajeFormulario));

    formularioRegistro.addEventListener("submit", (e) => {
        e.preventDefault();

        const nombre = document.getElementById("nombre").value.trim();
        const correo = document.getElementById("correo").value.trim().toLowerCase();
        const numero = campoNumero.value.trim();
        const password = campoPassword.value;
        const acepta = document.getElementById("consentimiento").checked;

        if (!nombre || !correo || !numero || !password) {
            mostrarMensaje(mensajeFormulario, "error", "⚠️ Por favor, completa todos los campos.");
            return;
        }
        if (nombre.length < 3) {
            mostrarMensaje(mensajeFormulario, "error", "⚠️ El nombre debe tener al menos 3 caracteres.");
            return;
        }
        if (!esCorreoValido(correo)) {
            mostrarMensaje(mensajeFormulario, "error", "⚠️ Ingresa un correo válido, por ejemplo juan@ejemplo.com.");
            return;
        }
        if (!esTelefonoValido(numero)) {
            mostrarMensaje(mensajeFormulario, "error", "⚠️ Ingresa un celular válido: 9 dígitos que empiecen con 9.");
            return;
        }
        if (password.length < 6) {
            mostrarMensaje(mensajeFormulario, "error", "⚠️ La contraseña debe tener al menos 6 caracteres.");
            return;
        }
        if (!acepta) {
            mostrarMensaje(mensajeFormulario, "error", "⚠️ Debes aceptar el uso de tus datos para continuar.");
            return;
        }

        const usuarios = leerUsuarios();
        if (usuarios.some((u) => u.correo === correo)) {
            mostrarMensaje(mensajeFormulario, "error", "⚠️ Ese correo ya está registrado. Ingresa en 'Iniciar sesión'.");
            return;
        }

        const nuevoUsuario = { nombre, correo, numero, password };
        usuarios.push(nuevoUsuario);
        guardarUsuarios(usuarios);
        guardarSesion(nuevoUsuario);

        if (sessionStorage.getItem("volverAlCarrito") === "true") {
            sessionStorage.removeItem("volverAlCarrito");
            location.href = "carrito.html";
            return;
        }

        mostrarMensaje(mensajeFormulario, "exito", `¡Cuenta creada con éxito, ${nombre}! Ya puedes realizar tus compras.`);
        formularioRegistro.reset();
        setTimeout(() => location.reload(), 1000);
    });
}

if (formularioLogin) {
    formularioLogin.addEventListener("input", () => limpiarMensaje(mensajeFormulario));

    formularioLogin.addEventListener("submit", (e) => {
        e.preventDefault();

        const correo = document.getElementById("correoLogin").value.trim().toLowerCase();
        const password = document.getElementById("passwordLogin").value;

        const usuario = leerUsuarios().find((u) => u.correo === correo && u.password === password);
        if (!usuario) {
            mostrarMensaje(mensajeFormulario, "error", "⚠️ Correo o contraseña incorrectos.");
            return;
        }

        guardarSesion(usuario);

        if (sessionStorage.getItem("volverAlCarrito") === "true") {
            sessionStorage.removeItem("volverAlCarrito");
            location.href = "carrito.html";
            return;
        }

        mostrarMensaje(mensajeFormulario, "exito", `¡Bienvenido de nuevo, ${usuario.nombre}!`);
        setTimeout(() => location.reload(), 800);
    });
}
