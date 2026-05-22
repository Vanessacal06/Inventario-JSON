let inventario = JSON.parse(localStorage.getItem("inventario")) || [
  {
    codigo: 100,
    nombre: "Laptop",
    categoria: "Tecnologia",
    precio: 2500,
    cantidad: 10
  },

  {
    codigo: 101,
    nombre: "Mouse",
    categoria: "Accesorios",
    precio: 60,
    cantidad: 25
  }
];

let editar = null;

const tabla = document.getElementById("contenido");

const buscar = document.getElementById("buscar");

const botonGuardar = document.getElementById("guardar");

const botonJSON = document.getElementById("json");

mostrarDatos();

buscar.addEventListener("keyup", filtrarProductos);

botonGuardar.addEventListener("click", guardarProducto);

botonJSON.addEventListener("click", exportarJSON);

function mostrarDatos(lista = inventario) {

  tabla.innerHTML = "";

  lista.forEach(producto => {

    tabla.innerHTML += `
    
      <tr>

        <td>${producto.codigo}</td>
        <td>${producto.nombre}</td>
        <td>${producto.categoria}</td>
        <td>$ ${producto.precio}</td>
        <td>${producto.cantidad}</td>

        <td>

          <button onclick="modificar(${producto.codigo})">
            Editar
          </button>

          <button onclick="borrar(${producto.codigo})">
            Eliminar
          </button>

        </td>

      </tr>
    
    `;
  });

  localStorage.setItem(
    "inventario",
    JSON.stringify(inventario)
  );
}

function guardarProducto() {

  const nombre = document.getElementById("nombre").value;

  const categoria = document.getElementById("categoria").value;

  const precio = document.getElementById("precio").value;

  const cantidad = document.getElementById("cantidad").value;

  if (
    nombre === "" ||
    categoria === "" ||
    precio === "" ||
    cantidad === ""
  ) {
    alert("Complete los campos");
    return;
  }

  if (editar !== null) {

    inventario = inventario.map(item => {

      if (item.codigo === editar) {

        return {
          ...item,
          nombre,
          categoria,
          precio: Number(precio),
          cantidad: Number(cantidad)
        };
      }

      return item;
    });

    editar = null;

  } else {

    const nuevoProducto = {

      codigo: new Date().getTime(),

      nombre,

      categoria,

      precio: Number(precio),

      cantidad: Number(cantidad)
    };

    inventario.push(nuevoProducto);
  }

  limpiarCampos();

  mostrarDatos();
}

function modificar(codigo) {

  const encontrado = inventario.find(
    producto => producto.codigo === codigo
  );

  document.getElementById("nombre").value = encontrado.nombre;

  document.getElementById("categoria").value = encontrado.categoria;

  document.getElementById("precio").value = encontrado.precio;

  document.getElementById("cantidad").value = encontrado.cantidad;

  editar = codigo;
}

function borrar(codigo) {

  inventario = inventario.filter(
    producto => producto.codigo !== codigo
  );

  mostrarDatos();
}

function filtrarProductos() {

  const texto = buscar.value.toLowerCase();

  const resultado = inventario.filter(producto =>

    producto.nombre.toLowerCase().includes(texto) ||

    producto.categoria.toLowerCase().includes(texto)

  );

  mostrarDatos(resultado);
}

function limpiarCampos() {

  document.getElementById("nombre").value = "";

  document.getElementById("categoria").value = "";

  document.getElementById("precio").value = "";

  document.getElementById("cantidad").value = "";
}

function exportarJSON() {

  const datos = JSON.stringify(
    inventario,
    null,
    2
  );

  const archivo = document.createElement("a");

  archivo.href =
    "data:text/json;charset=utf-8," +
    encodeURIComponent(datos);

  archivo.download = "productos.json";

  archivo.click();
}