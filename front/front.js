// 🌙 Modo oscuro
document.getElementById('modoOscuro').addEventListener('click', () => {
    document.body.classList.toggle('bg-dark');
    document.body.classList.toggle('text-light');
});

// 🔍 Buscador de productos
document.getElementById('buscador').addEventListener('input', e => {
    const texto = e.target.value.toLowerCase();
    document.querySelectorAll('.producto').forEach(prod => {
        const nombre = prod.querySelector('.nombre-producto').textContent.toLowerCase();
        prod.style.display = nombre.includes(texto) ? 'block' : 'none';
    });
});

// 🛒 Agregar al carrito
const botonesAgregar = document.querySelectorAll('.boton-agregar');
const numerito = document.querySelector('.numerito');
const contador = document.getElementById('contador');
let contadorCarrito = 0;

botonesAgregar.forEach(boton => {
    boton.addEventListener('click', () => {
        contadorCarrito++;
        numerito.textContent = contadorCarrito;
        contador.textContent = contadorCarrito;
        boton.textContent = 'Agregado ✅';
        setTimeout(() => {
            boton.textContent = 'Agregar al carrito';
        }, 1000);
    });
});

// 🧹 Filtro por categoría
document.querySelectorAll('.boton-categoria').forEach(boton => {
    boton.addEventListener('click', () => {
        const categoria = boton.textContent.trim().toLowerCase();
        document.querySelectorAll('.producto').forEach(prod => {
            if (categoria === 'todos los productos' || prod.classList.contains(categoria)) {
                prod.style.display = 'block';
            } else {
                prod.style.display = 'none';
            }
        });
    });
});