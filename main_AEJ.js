// Base de datos de productos
const productos = [
    { id: 1, nombre: "Camisa Oversize", categoria: "mujer", precio: 450, imagen: "img/camisa-oversize.jpg", descuento: 0 },
    { id: 2, nombre: "Pantalón Cargo", categoria: "hombre", precio: 680, imagen: "img/pantalon-cargo.jpg", descuento: 10 },
    { id: 3, nombre: "Gorra Vintage", categoria: "accesorios", precio: 250, imagen: "img/gorra.jpg", descuento: 0 },
    { id: 4, nombre: "Vestido Lino", categoria: "mujer", precio: 890, imagen: "img/vestido-lino.jpg", descuento: 20 },
    { id: 5, nombre: "Chaqueta Denim", categoria: "hombre", precio: 1200, imagen: "img/chaqueta-denim.jpg", descuento: 15 },
    { id: 6, nombre: "Bolso Tote", categoria: "accesorios", precio: 550, imagen: "img/bolso-tote.jpg", descuento: 0 },
    { id: 7, nombre: "Top Algodón", categoria: "mujer", precio: 320, imagen: "img/top-algodon.jpg", descuento: 0 },
    { id: 8, nombre: "Zapatillas Urban", categoria: "hombre", precio: 950, imagen: "img/zapatillas.jpg", descuento: 25 }
];

// Promociones
const promociones = [
    { id: 1, nombre: "2x1 en Camisas", descripcion: "Lleva 2 camisas y paga 1", descuento: 50, imagen: "img/promo-camisas.jpg" },
    { id: 2, nombre: "Envío gratis", descripcion: "En compras mayores a Q500", descuento: 0, imagen: "img/promo-envio.jpg" },
    { id: 3, nombre: "Outlet de verano", descripcion: "Hasta 40% en ropa de temporada", descuento: 40, imagen: "img/promo-outlet.jpg" },
    { id: 4, nombre: "Primera compra", descripcion: "10% de descuento con código VIBE10", descuento: 10, imagen: "img/promo-primera.jpg" }
];

// Reseñas (se guardan en localStorage)
let reseñas = [];

// Cargar reseñas guardadas
function cargarReseñas() {
    const guardadas = localStorage.getItem('vibeco_resenas');
    if (guardadas) {
        reseñas = JSON.parse(guardadas);
    } else {
        reseñas = [
            { nombre: "Ana García", estrellas: 5, comentario: "Me encantó la calidad de la ropa, volveré a comprar.", fecha: "2026-05-15" },
            { nombre: "Carlos Méndez", estrellas: 4, comentario: "Buenos productos, el envío fue rápido.", fecha: "2026-05-10" },
            { nombre: "Laura Fernández", estrellas: 5, comentario: "El diseño es hermoso y muy cómodo.", fecha: "2026-05-05" }
        ];
        guardarReseñas();
    }
}

function guardarReseñas() {
    localStorage.setItem('vibeco_resenas', JSON.stringify(reseñas));
}

// Mostrar productos en página de inicio
function mostrarProductosInicio() {
    const grid = document.getElementById('productosGrid');
    if (!grid) return;
    
    const productosMostrar = productos.slice(0, 4);
    grid.innerHTML = productosMostrar.map(p => {
        const precioFinal = p.precio * (1 - p.descuento/100);
        return `
            <div class="producto-card">
                <img src="${p.imagen}" alt="${p.nombre}">
                <div class="producto-info">
                    <h4>${p.nombre}</h4>
                    <p class="precio">
                        Q${precioFinal.toFixed(2)}
                        ${p.descuento > 0 ? `<span class="precio-antiguo">Q${p.precio}</span>` : ''}
                    </p>
                </div>
            </div>
        `;
    }).join('');
}

// Mostrar categorías con filtros
function mostrarCategorias(filtro = 'todos') {
    const grid = document.getElementById('categoriasGrid');
    if (!grid) return;
    
    let filtrados = productos;
    if (filtro !== 'todos') {
        filtrados = productos.filter(p => p.categoria === filtro);
    }
    
    grid.innerHTML = filtrados.map(p => {
        const precioFinal = p.precio * (1 - p.descuento/100);
        return `
            <div class="producto-card">
                <img src="${p.imagen}" alt="${p.nombre}">
                <div class="producto-info">
                    <h4>${p.nombre}</h4>
                    <p class="categoria">${p.categoria}</p>
                    <p class="precio">
                        Q${precioFinal.toFixed(2)}
                        ${p.descuento > 0 ? `<span class="precio-antiguo">Q${p.precio}</span>` : ''}
                    </p>
                </div>
            </div>
        `;
    }).join('');
}

// Mostrar promociones
function mostrarPromociones() {
    const grid = document.getElementById('promocionesGrid');
    if (!grid) return;
    
    grid.innerHTML = promociones.map(promo => `
        <div class="promo-card">
            ${promo.descuento > 0 ? `<div class="promo-badge">-${promo.descuento}%</div>` : ''}
            <img src="${promo.imagen}" alt="${promo.nombre}">
            <div class="promo-info">
                <h3>${promo.nombre}</h3>
                <p>${promo.descripcion}</p>
                <a href="#" class="btn-oferta">Aprovechar oferta →</a>
            </div>
        </div>
    `).join('');
}

// Mostrar reseñas
function mostrarReseñas() {
    const grid = document.getElementById('resenasGrid');
    if (!grid) return;
    
    grid.innerHTML = reseñas.map(r => {
        const estrellas = '★'.repeat(r.estrellas) + '☆'.repeat(5 - r.estrellas);
        return `
            <div class="resena-card">
                <div class="resena-header">
                    <span class="resena-nombre">${r.nombre}</span>
                    <div class="resena-estrellas">${estrellas}</div>
                </div>
                <p class="resena-comentario">${r.comentario}</p>
                <p class="resena-fecha">${r.fecha || 'hace poco'}</p>
            </div>
        `;
    }).join('');
}

// Agregar nueva reseña
function agregarReseña(nombre, estrellas, comentario) {
    const nueva = {
        nombre: nombre,
        estrellas: parseInt(estrellas),
        comentario: comentario,
        fecha: new Date().toISOString().split('T')[0]
    };
    reseñas.unshift(nueva);
    guardarReseñas();
    mostrarReseñas();
    actualizarRating();
}

// Actualizar resumen de rating
function actualizarRating() {
    const ratingDiv = document.querySelector('.rating-summary');
    if (!ratingDiv) return;
    
    const total = reseñas.length;
    const suma = reseñas.reduce((acc, r) => acc + r.estrellas, 0);
    const promedio = (suma / total).toFixed(1);
    
    const estrellasCompletas = Math.floor(promedio);
    const mediaEstrella = (promedio % 1) >= 0.5;
    
    let estrellasHtml = '';
    for (let i = 0; i < estrellasCompletas; i++) {
        estrellasHtml += '<i class="fas fa-star"></i>';
    }
    if (mediaEstrella) {
        estrellasHtml += '<i class="fas fa-star-half-alt"></i>';
    }
    while (estrellasHtml.split('<i').length - 1 < 5) {
        estrellasHtml += '<i class="far fa-star"></i>';
    }
    
    ratingDiv.innerHTML = `
        <div class="rating-score">
            <span class="score">${promedio}</span>
            <div class="stars">${estrellasHtml}</div>
            <p>Basado en ${total} reseñas</p>
        </div>
    `;
}

// Event listeners para filtros
function initFiltros() {
    const botones = document.querySelectorAll('.filtro-btn');
    if (!botones.length) return;
    
    botones.forEach(btn => {
        btn.addEventListener('click', () => {
            botones.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const categoria = btn.getAttribute('data-categoria');
            mostrarCategorias(categoria);
        });
    });
}

// Event listener para formulario de reseñas
function initFormResena() {
    const form = document.getElementById('formResena');
    if (!form) return;
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const nombre = document.getElementById('nombreResena').value;
        const estrellas = document.getElementById('estrellasResena').value;
        const comentario = document.getElementById('comentarioResena').value;
        
        if (nombre && comentario) {
            agregarReseña(nombre, estrellas, comentario);
            form.reset();
            alert('¡Gracias por tu reseña!');
        }
    });
}

// Inicializar todo cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    cargarReseñas();
    mostrarProductosInicio();
    mostrarCategorias();
    mostrarPromociones();
    mostrarReseñas();
    actualizarRating();
    initFiltros();
    initFormResena();
});