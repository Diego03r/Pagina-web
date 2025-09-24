// Productos con imágenes optimizadas para Chrome
    const productos = [
      {
        id: 1,
        nombre: "iPhone 17 Pro Max",
        descripcion: "Pantalla Super Retina XDR 6.7\", chip A17 Pro, cámara principal de 48MP con zoom óptico 5x.",
        precio: 1299.99,
        categoria: "electronica",
        imagen: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcQNtlyJ4ih44f0_StTg9ht5H5TLIEub_RnE-QJSxP9UDAHBic2YL30aWSZA5C_yhbqM-1rs67dzksjIT3MnbtOxc3gWoXk0GEnu3D1TZ_HBFA7HI0zaVKD-J3VlxjDABnbZNr2YLfxadg&usqp=CAc",
        destacado: true,
        stock: 15
      },
      {
        id: 2,
        nombre: "AirPods Pro 2",
        descripcion: "Cancelación activa de ruido, audio espacial personalizado, hasta 30 horas de batería total.",
        precio: 249.99,
        categoria: "audio",
        imagen: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcTjP_Gg93bJesEEz7dULtzpJQ-REM2biB8SFWDc_dDFQ62Vroi5RtyGTOu1nK3ufiHQrw2ajHkyubRPp59jnxmOjSvFWqGtIThVdWyzei5U9lHjJWvE6iv-iCrQHDLnTUSP4rIGujB_qtU&usqp=CAc",
        destacado: false,
        stock: 8
      },
      {
        id: 3,
        nombre: "MacBook Pro M3",
        descripcion: "Chip M3 de 8 núcleos, 16GB RAM unificada, SSD 512GB, pantalla Liquid Retina XDR 14\".",
        precio: 1999.00,
        categoria: "computacion",
        imagen: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcQa7lDNQNwSYbiUoBoU48smkVZMgHObH2UwkXMoBHyIBep_MYuGC9omOW33pdge-XIXd3lnBa0jfU_6g36o_in_4E2LgeP1ixxPhKEsOqzi4umJ8MXpdyiQtT9_j1j7PU5N-YA9jGY2ncU&usqp=CAc",
        destacado: true,
        stock: 5
      },
      {
        id: 4,
        nombre: "Apple Watch Ultra 2",
        descripcion: "Caja de titanio, GPS + Cellular, resistencia extrema, batería de hasta 72 horas.",
        precio: 799.99,
        categoria: "wearables",
        imagen: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcSqBU9BqPWka7xw8i3hVLXpKaYnM_JOVIaifb-aCsrnpYQORu6zPDfTiMNEzz-IXEYFyCqmGUhchH6w1qEZZhYm2OLjV3EvztBPVVjH8omffW6K-sYWYHH9gOYfUMeUjhw5nGMtt8E&usqp=CAc",
        destacado: false,
        stock: 12
      },
      {
        id: 5,
        nombre: "iPad Air 13",
        descripcion: "Chip M2, pantalla Liquid Retina 10.9\", compatible con Apple Pencil y Magic Keyboard.",
        precio: 699.00,
        categoria: "electronica",
        imagen: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQv1PppMMVbaISJNdcj4erAwpgXqayzrjYPbRdxup-rWPx-fa3kHZAQckNjVthR_y1-oKUtnZKfjNdojADpM4lQgn6OFGal7uII5SDVBNYTJ2r6TcpztSK7JrQchc8w-3a3S8yjp-VTyA&usqp=CAc",
        destacado: false,
        stock: 20
      },
      {
        id: 6,
        nombre: "Sony WH-1000XM5",
        descripcion: "Auriculares over-ear premium, cancelación de ruido líder en la industria, 30h de batería.",
        precio: 399.99,
        categoria: "audio",
        imagen: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcSAHIi7kCWRAGCRFYBYwBbOFo-Gdl0h91yn5e-RMucScJ_ULE2sb74XfLWqnk_h266gcThlPX-J6yVhNmgRDNIEf2r1lMDx3ac64ax5x6Y5jIx9BFmynXyWvzhKMkLVrhCKtSmOQ52Rn7A&usqp=CAc",
        destacado: true,
        stock: 7
      },
      {
        id: 7,
        nombre: "Samsung Galaxy S24 Ultra",
        descripcion: "Pantalla Dynamic AMOLED 6.8\", S Pen integrado, cámara de 200MP con IA avanzada.",
        precio: 1199.99,
        categoria: "electronica",
        imagen: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcSARIKrjYl-jTL7ZOur8mQuStpWCAYeRR11ZgtVzvFkzhtfO8QRA-foERGod3w5SA0ifE3j0Ub6Db9o2qQnpLQJ8E9aBcxGQ3CnOu9Rn69-4mCKwReiMtc8ztaWpZTUPcsyky3jCYlDYA&usqp=CAc",
        destacado: false,
        stock: 18
      }
    ];

    let carrito = {};
    let filtroActual = 'todos';

    // Mostrar productos con carga optimizada de imágenes
    function mostrarProductos(categoria = 'todos') {
      const contenedor = document.getElementById('productos-container');
      
      // Fade out
      contenedor.style.opacity = '0';
      
      setTimeout(() => {
        contenedor.innerHTML = '';
        let productosAMostrar = categoria === 'todos' ? productos : productos.filter(p => p.categoria === categoria);

        productosAMostrar.forEach((prod, index) => {
          const card = document.createElement('div');
          card.className = 'col-12 col-sm-6 col-lg-4 col-xl-3';
          card.style.opacity = '0';
          card.style.transform = 'translateY(30px)';
          
          const stockBadge = prod.stock < 10 ? 
            `<span class="badge bg-warning position-absolute top-0 start-0 m-2">¡Últimas ${prod.stock}!</span>` :
            '';
          
          const destacadoBadge = prod.destacado ? 
            '<span class="badge bg-success position-absolute top-0 end-0 m-2"><i class="bi bi-star-fill me-1"></i>Destacado</span>' :
            '';

          card.innerHTML = `
            <div class="card h-100 position-relative">
              ${stockBadge}
              ${destacadoBadge}
              <img src="" data-src="${prod.imagen}" alt="${prod.nombre}" 
                   class="card-img-top loading" loading="lazy" 
                   onerror="this.src='https://via.placeholder.com/400x300/6c63ff/ffffff?text=${encodeURIComponent(prod.nombre)}'"
                   onload="this.classList.remove('loading')" />
              <div class="card-body d-flex flex-column">
                <h5 class="card-title fw-bold">${prod.nombre}</h5>
                <p class="card-text text-muted flex-grow-1">${prod.descripcion}</p>
                <div class="d-flex justify-content-between align-items-center mt-3">
                  <span class="price-tag">${prod.precio.toLocaleString()}</span>
                  <button class="btn btn-primary" onclick="agregarAlCarrito(${prod.id})" 
                          ${prod.stock === 0 ? 'disabled' : ''}>
                    <i class="bi bi-plus-lg me-1"></i>Agregar
                  </button>
                </div>
                <small class="text-muted mt-2">
                  <i class="bi bi-box-seam me-1"></i>Stock: ${prod.stock} unidades
                </small>
              </div>
            </div>
          `;
          contenedor.appendChild(card);

          // Cargar imagen con delay
          setTimeout(() => {
            const img = card.querySelector('.card-img-top');
            img.src = img.dataset.src;
          }, index * 100);

          // Animación de entrada
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, index * 150);
        });

        // Fade in
        setTimeout(() => {
          contenedor.style.opacity = '1';
        }, 100);
      }, 200);
    }

    // Agregar al carrito con feedback visual
    function agregarAlCarrito(id) {
      const producto = productos.find(p => p.id === id);
      
      if (producto.stock === 0) {
        mostrarNotificacion('Producto sin stock', 'error');
        return;
      }

      if (carrito[id]) {
        if (carrito[id] >= producto.stock) {
          mostrarNotificacion('No hay más stock disponible', 'warning');
          return;
        }
        carrito[id]++;
      } else {
        carrito[id] = 1;
      }

      actualizarContadorCarrito();
      mostrarNotificacion(`${producto.nombre} agregado al carrito`, 'success');
      
      // Animación del botón
      const btn = event.target;
      btn.innerHTML = '<i class="bi bi-check-lg"></i>';
      btn.classList.add('btn-success');
      
      setTimeout(() => {
        btn.innerHTML = '<i class="bi bi-plus-lg me-1"></i>Agregar';
        btn.classList.remove('btn-success');
      }, 1000);
    }

    // Notificaciones toast
    function mostrarNotificacion(mensaje, tipo = 'success') {
      const toast = document.createElement('div');
      toast.className = `alert alert-${tipo === 'error' ? 'danger' : tipo} position-fixed`;
      toast.style.cssText = 'top: 100px; right: 20px; z-index: 9999; min-width: 300px; opacity: 0; transform: translateX(100%);';
      toast.innerHTML = `
        <i class="bi bi-${tipo === 'success' ? 'check-circle' : tipo === 'warning' ? 'exclamation-triangle' : 'x-circle'} me-2"></i>
        ${mensaje}
      `;
      
      document.body.appendChild(toast);
      
      setTimeout(() => {
        toast.style.opacity = '1';
        toast.style.transform = 'translateX(0)';
      }, 100);
      
      setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(100%)';
        setTimeout(() => toast.remove(), 300);
      }, 3000);
    }

    // Actualizar contador del carrito
    function actualizarContadorCarrito() {
      const count = Object.values(carrito).reduce((a, b) => a + b, 0);
      document.getElementById('carrito-count').textContent = count;
      
      // Animación del badge
      const badge = document.getElementById('carrito-count');
      badge.style.transform = 'scale(1.3)';
      setTimeout(() => {
        badge.style.transform = 'scale(1)';
      }, 200);
    }

    // Mostrar carrito mejorado
    function mostrarCarrito() {
      const carritoBody = document.getElementById('carrito-body');
      carritoBody.innerHTML = '';

      if (Object.keys(carrito).length === 0) {
        carritoBody.innerHTML = `
          <div class="empty-cart">
            <i class="bi bi-cart-x display-1 text-muted"></i>
            <h4 class="mt-3">Tu carrito está vacío</h4>
            <p>¡Agrega algunos productos increíbles!</p>
          </div>
        `;
        actualizarTotal(0);
        return;
      }

      let total = 0;

      Object.entries(carrito).forEach(([id, qty]) => {
        const prod = productos.find(p => p.id === +id);
        const subtotal = prod.precio * qty;
        total += subtotal;

        const itemDiv = document.createElement('div');
        itemDiv.className = 'cart-item';
        itemDiv.innerHTML = `
          <div class="row align-items-center">
            <div class="col-md-3">
              <img src="${prod.imagen}" alt="${prod.nombre}" class="img-fluid rounded" style="max-height: 80px; object-fit: cover;" />
            </div>
            <div class="col-md-4">
              <h6 class="fw-bold">${prod.nombre}</h6>
              <small class="text-muted">$${prod.precio.toLocaleString()} c/u</small>
            </div>
            <div class="col-md-3">
              <div class="quantity-controls">
                <button class="quantity-btn" onclick="cambiarCantidad(${id}, -1)">-</button>
                <input type="number" min="1" max="${prod.stock}" value="${qty}" 
                       class="form-control text-center" style="width: 60px;" 
                       onchange="actualizarCantidad(${id}, this.value)" />
                <button class="quantity-btn" onclick="cambiarCantidad(${id}, 1)">+</button>
              </div>
            </div>
            <div class="col-md-2 text-end">
              <div class="fw-bold mb-2">$${subtotal.toLocaleString()}</div>
              <button class="btn btn-outline-danger btn-sm" onclick="eliminarDelCarrito(${id})">
                <i class="bi bi-trash"></i>
              </button>
            </div>
          </div>
        `;
        carritoBody.appendChild(itemDiv);
      });

      actualizarTotal(total);
    }

    // Funciones del carrito
    function cambiarCantidad(id, cambio) {
      const producto = productos.find(p => p.id === +id);
      const nuevaCantidad = carrito[id] + cambio;
      
      if (nuevaCantidad < 1) {
        eliminarDelCarrito(id);
        return;
      }
      
      if (nuevaCantidad > producto.stock) {
        mostrarNotificacion('No hay suficiente stock', 'warning');
        return;
      }
      
      carrito[id] = nuevaCantidad;
      mostrarCarrito();
      actualizarContadorCarrito();
    }

    function actualizarCantidad(id, valor) {
      const cantidad = parseInt(valor);
      const producto = productos.find(p => p.id === +id);
      
      if (cantidad < 1 || isNaN(cantidad)) {
        eliminarDelCarrito(id);
        return;
      }
      
      if (cantidad > producto.stock) {
        mostrarNotificacion('No hay suficiente stock', 'warning');
        document.querySelector(`input[onchange*="${id}"]`).value = carrito[id];
        return;
      }
      
      carrito[id] = cantidad;
      mostrarCarrito();
      actualizarContadorCarrito();
    }

    function eliminarDelCarrito(id) {
      delete carrito[id];
      mostrarCarrito();
      actualizarContadorCarrito();
      mostrarNotificacion('Producto eliminado del carrito', 'success');
    }

    function actualizarTotal(total) {
      document.getElementById('carrito-total').innerHTML = `
        <i class="bi bi-currency-dollar me-2"></i>Total: ${total.toLocaleString()}
      `;
    }

    // Función de compra
    function comprar() {
      if (Object.keys(carrito).length === 0) {
        mostrarNotificacion('Tu carrito está vacío', 'warning');
        return;
      }
      
      const total = Object.entries(carrito).reduce((acc, [id, qty]) => {
        const prod = productos.find(p => p.id === +id);
        return acc + prod.precio * qty;
      }, 0);
      
      // Simular procesamiento
      const btnComprar = document.getElementById('btn-comprar');
      const originalText = btnComprar.innerHTML;
      btnComprar.innerHTML = '<div class="spinner-border spinner-border-sm me-2" role="status"></div>Procesando...';
      btnComprar.disabled = true;
      
      setTimeout(() => {
        mostrarNotificacion(`¡Compra realizada con éxito! Total: ${total.toLocaleString()}`, 'success');
        carrito = {};
        actualizarContadorCarrito();
        mostrarCarrito();
        
        // Cerrar modal
        const modal = bootstrap.Modal.getInstance(document.getElementById('carritoModal'));
        modal.hide();
        
        // Restaurar botón
        btnComprar.innerHTML = originalText;
        btnComprar.disabled = false;
      }, 2000);
    }

    // Event listeners
    document.querySelectorAll('.filtro-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.filtro-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        mostrarProductos(btn.dataset.categoria);
      });
    });

    // Formulario de contacto
    document.getElementById('form-contacto').addEventListener('submit', (e) => {
      e.preventDefault();
      
      const nombre = document.getElementById('nombre').value.trim();
      const email = document.getElementById('email').value.trim();
      const mensaje = document.getElementById('mensaje').value.trim();

      if (!nombre || !email || !mensaje) {
        mostrarNotificacion('Por favor completa todos los campos', 'warning');
        return;
      }

      // Mostrar loading
      const spinner = document.getElementById('loading-spinner');
      const submitBtn = e.target.querySelector('button[type="submit"]');
      spinner.style.display = 'inline-block';
      submitBtn.disabled = true;

      // Simular envío
      setTimeout(() => {
        document.getElementById('contacto-alert').classList.remove('d-none');
        e.target.reset();
        spinner.style.display = 'none';
        submitBtn.disabled = false;
        
        setTimeout(() => {
          document.getElementById('contacto-alert').classList.add('d-none');
        }, 4000);
      }, 1500);
    });

    // Event listeners del carrito
    document.getElementById('carrito-btn').addEventListener('click', mostrarCarrito);
    document.getElementById('btn-comprar').addEventListener('click', comprar);

    // Smooth scroll para navegación
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      });
    });

    // Lazy loading para imágenes
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.classList.remove('loading');
          observer.unobserve(img);
        }
      });
    });

    // Inicialización
    window.addEventListener('DOMContentLoaded', () => {
      mostrarProductos();
      actualizarContadorCarrito();
      
      // Precargar imágenes críticas
      productos.slice(0, 4).forEach(prod => {
        const img = new Image();
        img.src = prod.imagen;
      });
    });

    // Efectos de scroll para navbar
    let lastScrollTop = 0;
    window.addEventListener('scroll', () => {
      const navbar = document.querySelector('.navbar');
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      
      if (scrollTop > 100) {
        navbar.style.backgroundColor = 'rgba(102, 126, 234, 0.95)';
        navbar.style.backdropFilter = 'blur(10px)';
      } else {
        navbar.style.backgroundColor = '';
        navbar.style.backdropFilter = '';
      }
      
      lastScrollTop = scrollTop;
    });