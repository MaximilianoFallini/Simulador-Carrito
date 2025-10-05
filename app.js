// Variables
let productos = ["manzana", "banana", "pera", "naranja", "kiwi", "calabaza"];
const precios = [100, 150, 70, 80, 130, 150];
let total = 0;
let carritoFinal = [];

// Función agregar items al carrito
function agregarAlCarrito(producto) {
  carritoFinal.push(productos[producto]);
  total += precios[producto];
  alert("Agregaste " + productos[producto] + " al carrito. Total: $" + total);
}

// Flujo principal
let carrito = prompt("Hola, ¿qué querés hacer?\n(1) Agregar un producto al carrito\n(2) Salir");

if (carrito == 1) {
  let producto;
  while (producto != 6) {
    producto = parseInt(prompt(
      "Elegí un producto:\n" +
      "0. Manzana ($100)\n" +
      "1. Banana ($150)\n" +
      "2. Pera ($70)\n" +
      "3. Naranja ($80)\n" +
      "4. Kiwi ($130)\n" +
      "5. Calabaza ($150)\n" +
      "6. Terminar compra"
    ));

    if (producto >= 0 && producto < productos.length) {
      agregarAlCarrito(producto);
    } else if (producto == 6) {
      alert("Terminando tu compra...");
    } else {
      alert("Opción no válida");
    }
  }

  alert("Tu compra final es: " + carritoFinal.join(", ") + "\nTotal: $" + total);

} else if (carrito == 2) {
  alert("Gracias por visitarnos");
} else {
  alert("Opción no válida en el menú principal");
}

seguir = confirm("¿Querés volver a comprar?");
if (seguir) {
  location.reload();
}
