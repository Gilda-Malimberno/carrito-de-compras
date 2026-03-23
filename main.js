const contenedorProductos = document.getElementById("productos");
const contenedorCarrito = document.getElementById("carrito");
const totalElemento = document.getElementById("total");
const contador = document.getElementById("contador");

let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

async function obtenerProductos() {
  const res = await fetch("https://fakestoreapi.com/products");
  const data = await res.json();

  const filtrados = data.filter(p =>
    p.category === "women's clothing" || p.category === "jewelery"
  );

  mostrarProductos(filtrados);
}

function mostrarProductos(productos) {
  contenedorProductos.innerHTML = "";

  productos.forEach(producto => {
    const div = document.createElement("div");
    div.classList.add("col-md-3");

    div.innerHTML = `
      <div class="card mb-4">
        <img src="${producto.image}" class="card-img-top" style="height:200px; object-fit:contain;">
        <div class="card-body text-center">
          <h6>${producto.title}</h6>
          <p>$${producto.price}</p>
          <button class="btn btn-dark">Agregar</button>
        </div>
      </div>
    `;

    div.querySelector("button").onclick = () => agregarAlCarrito(producto);

    contenedorProductos.appendChild(div);
  });
}

function agregarAlCarrito(producto) {
  const existe = carrito.find(p => p.id === producto.id);

  if (existe) {
    existe.cantidad++;
  } else {
    carrito.push({
      id: producto.id,
      title: producto.title,
      price: Number(producto.price),
      cantidad: 1
    });
  }

  Toastify({
    text: "Agregado al carrito 🛒",
    duration: 1500,
    gravity: "top",
    position: "right",
  }).showToast();

  actualizar();
}

function renderCarrito() {
  contenedorCarrito.innerHTML = "";

  carrito.forEach(prod => {
    const div = document.createElement("div");

    div.innerHTML = `
      <div class="d-flex justify-content-between align-items-center mb-2">
        <div>
          <small>${prod.title}</small><br>
          <strong>x${prod.cantidad}</strong>
        </div>
        <div>
          $${(prod.price * prod.cantidad).toFixed(2)}
        </div>
      </div>
      <div class="text-end mb-2">
        <button class="btn btn-sm btn-success">+</button>
        <button class="btn btn-sm btn-warning">-</button>
        <button class="btn btn-sm btn-danger">x</button>
      </div>
    `;

    div.querySelector(".btn-success").onclick = () => {
      prod.cantidad++;
      actualizar();
    };

    div.querySelector(".btn-warning").onclick = () => {
      prod.cantidad--;
      if (prod.cantidad <= 0) {
        carrito = carrito.filter(p => p.id !== prod.id);
      }
      actualizar();
    };

    div.querySelector(".btn-danger").onclick = () => {
      carrito = carrito.filter(p => p.id !== prod.id);
      actualizar();
    };

    contenedorCarrito.appendChild(div);
  });

  actualizarTotal();
}

function actualizarTotal() {
  const total = carrito.reduce((acc, p) => acc + p.price * p.cantidad, 0);
  totalElemento.textContent = "Total: $" + total.toFixed(2);

  const totalItems = carrito.reduce((acc, p) => acc + p.cantidad, 0);
  contador.textContent = totalItems;
}

function guardarCarrito() {
  localStorage.setItem("carrito", JSON.stringify(carrito));
}

function actualizar() {
  guardarCarrito();
  renderCarrito();
}

obtenerProductos();
renderCarrito();