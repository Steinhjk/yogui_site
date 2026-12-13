// =====================================================================
// Victoria Merling — comportamiento del sitio
// 1. Menú móvil   2. Modales   3. Pestañas   4. Tarjetas y anclas
// 5. Testimonios  6. Videos    7. Bitácora   8. Pago con Wompi
// =====================================================================

// ---------- 1. Menú móvil ----------
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
        const open = navLinks.classList.toggle('active');
        menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        menuToggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    });
}

// La barra se vuelve opaca al desplazarse
const navbar = document.querySelector('.navbar');
if (navbar) {
    const floating = document.querySelector('.floating-actions');
    const onScroll = () => {
        const scrolled = window.scrollY > 40;
        navbar.classList.toggle('is-scrolled', scrolled);
        if (floating) floating.classList.toggle('is-visible', scrolled);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
}

// Instagram: un ícono, dos cuentas. Con ratón abre al pasar; con toque o teclado, al pulsar
document.querySelectorAll('.ig-menu').forEach(menu => {
    const toggle = menu.querySelector('.ig-menu__toggle');
    toggle.addEventListener('click', (e) => {
        e.stopPropagation();
        const open = menu.classList.toggle('is-open');
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
});
const closeIgMenus = () => document.querySelectorAll('.ig-menu.is-open').forEach(menu => {
    menu.classList.remove('is-open');
    menu.querySelector('.ig-menu__toggle').setAttribute('aria-expanded', 'false');
});
document.addEventListener('click', (e) => { if (!e.target.closest('.ig-menu')) closeIgMenus(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeIgMenus(); });

// ---------- 2. Modales ----------
function openModal(modalId) {
    const modal = document.getElementById(`modal-${modalId}`);
    if (modal) {
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(`modal-${modalId}`);
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// Lector de libros (recursos)
function openBook(url, title) {
    const modal = document.getElementById('pdfModal');
    if (!modal) return;
    document.getElementById('pdf-frame').src = url;
    document.getElementById('pdfTitle').textContent = title;
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function closeBook() {
    const modal = document.getElementById('pdfModal');
    if (!modal) return;
    modal.style.display = 'none';
    document.getElementById('pdf-frame').src = '';
    document.body.style.overflow = 'auto';
}

// Cerrar al hacer clic fuera del contenido
window.addEventListener('click', (event) => {
    if (event.target.classList.contains('pdf-modal')) {
        closeBook();
    } else if (event.target.classList.contains('modal')) {
        event.target.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

// Cerrar con la tecla Escape
document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    closeBook();
    document.querySelectorAll('.modal').forEach(m => {
        if (m.style.display && m.style.display !== 'none') m.style.display = 'none';
    });
    document.body.style.overflow = 'auto';
});

// ---------- 3. Pestañas (recursos) ----------
function openTab(evt, tabName) {
    document.querySelectorAll('.tab-content').forEach(tab => tab.classList.remove('active'));
    document.querySelectorAll('.tab-link').forEach(link => {
        link.classList.remove('active');
        link.setAttribute('aria-pressed', 'false');
    });

    const target = document.getElementById(tabName);
    if (target) target.classList.add('active');
    if (evt && evt.currentTarget) {
        evt.currentTarget.classList.add('active');
        evt.currentTarget.setAttribute('aria-pressed', 'true');
    }
}

// ---------- 4. Tarjetas y anclas ----------
// Toda la tarjeta lleva al detalle; el enlace interno sigue siendo el control accesible
document.querySelectorAll('[data-href]').forEach(card => {
    card.addEventListener('click', (e) => {
        if (!e.target.closest('a')) window.location.href = card.dataset.href;
    });
});

// Desplazamiento suave para anclas internas
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        const target = document.querySelector(targetId);
        if (!target) return;
        e.preventDefault();
        if (navLinks) navLinks.classList.remove('active');
        target.scrollIntoView({ behavior: 'smooth' });
        target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
    });
});

// ---------- 5. Testimonios ----------
(function initTestimonials() {
    const slides = document.querySelectorAll('.testimonial-slide');
    const dots = document.querySelectorAll('.carousel-dot');
    if (!slides.length) return;

    let current = 0;

    function goTo(index) {
        slides[current].classList.remove('active');
        dots[current].classList.remove('active');
        current = (index + slides.length) % slides.length;
        slides[current].classList.add('active');
        dots[current].classList.add('active');
    }

    const prev = document.getElementById('testimonial-prev');
    const next = document.getElementById('testimonial-next');
    if (prev) prev.addEventListener('click', () => goTo(current - 1));
    if (next) next.addEventListener('click', () => goTo(current + 1));
    dots.forEach((dot, i) => dot.addEventListener('click', () => goTo(i)));

    // Extracto con "Leer completo"
    document.querySelectorAll('.quote-toggle').forEach(btn => {
        btn.addEventListener('click', () => {
            const quote = btn.previousElementSibling;
            const clamped = quote.classList.toggle('is-clamped');
            btn.setAttribute('aria-expanded', clamped ? 'false' : 'true');
            btn.textContent = clamped ? 'Leer completo' : 'Leer menos';
        });
    });
})();

// ---------- 6. Videos: el reproductor se carga solo al hacer clic ----------
document.querySelectorAll('.video-facade').forEach(facade => {
    facade.addEventListener('click', () => {
        if (facade.classList.contains('is-playing')) return;
        const start = facade.dataset.start ? `&start=${facade.dataset.start}` : '';
        const iframe = document.createElement('iframe');
        iframe.src = `https://www.youtube-nocookie.com/embed/${facade.dataset.yt}?autoplay=1${start}`;
        iframe.title = facade.dataset.title || 'Video';
        iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
        iframe.allowFullscreen = true;
        facade.replaceChildren(iframe);
        facade.classList.add('is-playing');
    });
});

// ---------- 7. Bitácora: filtros ----------
(function initFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const cards = document.querySelectorAll('.memoria-card');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => {
                b.classList.remove('active');
                b.setAttribute('aria-pressed', 'false');
            });
            btn.classList.add('active');
            btn.setAttribute('aria-pressed', 'true');
            const filter = btn.dataset.filter;
            cards.forEach(card => {
                card.hidden = !(filter === 'all' || card.dataset.categoria === filter);
            });
        });
    });
})();

// ---------- 8. Pago con Wompi (tienda) ----------
// PENDIENTE: en producción esta URL debe apuntar al backend desplegado
// (o reemplazar el flujo por enlaces de pago de Wompi). Ver PROPUESTA_PULIDA_VISUAL.md, D.4.
const WOMPI_BACKEND_URL = 'http://localhost:3000';

// Catálogo de productos (espejo del backend)
const WOMPI_PRODUCTS = {
    'cordyceps': { id: 'cordyceps', name: 'Cordyceps', priceInCents: 9000000 },
    'melena-de-leon': { id: 'melena-de-leon', name: 'Melena de León', priceInCents: 9000000 }
};

const formatCOP = cents => `$${(cents / 100).toLocaleString('es-CO')} COP`;

function initializeWompiPayment(productId) {
    const product = WOMPI_PRODUCTS[productId];
    if (!product) {
        alert('Producto no encontrado');
        return;
    }
    document.getElementById('wompi-product-id').value = productId;
    document.getElementById('wompi-product-name').textContent = `${product.name} - ${formatCOP(product.priceInCents)}`;
    document.getElementById('wompi-quantity').value = 1;
    updateWompiTotal();
    openModal('wompi-customer');
}

function updateWompiTotal() {
    const product = WOMPI_PRODUCTS[document.getElementById('wompi-product-id').value];
    const quantity = parseInt(document.getElementById('wompi-quantity').value) || 1;
    if (product) {
        document.getElementById('wompi-total').textContent = `Total: ${formatCOP(product.priceInCents * quantity)}`;
    }
}

(function initWompiForm() {
    const quantityInput = document.getElementById('wompi-quantity');
    if (quantityInput) quantityInput.addEventListener('input', updateWompiTotal);
    const customerForm = document.getElementById('wompi-customer-form');
    if (customerForm) customerForm.addEventListener('submit', handleWompiFormSubmit);
})();

async function handleWompiFormSubmit(e) {
    e.preventDefault();

    const productId = document.getElementById('wompi-product-id').value;
    const quantity = parseInt(document.getElementById('wompi-quantity').value) || 1;
    const name = document.getElementById('wompi-name').value.trim();
    const email = document.getElementById('wompi-email').value.trim();
    const phone = document.getElementById('wompi-phone').value.trim();
    const address = document.getElementById('wompi-address').value.trim();

    if (!name || !email || !phone || !address) {
        alert('Por favor completa todos los campos');
        return;
    }

    const submitBtn = e.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Procesando...';
    submitBtn.disabled = true;

    try {
        const response = await fetch(`${WOMPI_BACKEND_URL}/api/payment/create-session`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ productId, quantity, customer: { name, email, phone, address } })
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error || 'Error creando sesión de pago');
        }

        const sessionData = await response.json();
        closeModal('wompi-customer');
        openWompiWidget(sessionData);
    } catch (error) {
        console.error('Error:', error);
        alert('Error al procesar el pago: ' + error.message);
    } finally {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }
}

function openWompiWidget(sessionData) {
    const checkout = new WidgetCheckout({
        currency: sessionData.currency,
        amountInCents: sessionData.amountInCents,
        reference: sessionData.reference,
        publicKey: sessionData.publicKey,
        signature: { integrity: sessionData.signature },
        customerData: {
            email: sessionData.customer.email,
            fullName: sessionData.customer.fullName,
            phoneNumber: sessionData.customer.phoneNumber,
            phoneNumberPrefix: '+57'
        },
        redirectUrl: window.location.href
    });

    checkout.open(function (result) {
        if (result.transaction) handlePaymentResult(result.transaction);
    });
}

function handlePaymentResult(transaction) {
    const states = {
        APPROVED: {
            mod: 'ok', icon: '✔', title: '¡Pago exitoso!',
            lines: ['Tu pedido ha sido procesado correctamente.', `Referencia: ${transaction.reference}`,
                `ID de transacción: ${transaction.id}`, 'Recibirás un correo de confirmación con los detalles del envío.']
        },
        DECLINED: {
            mod: 'error', icon: '✘', title: 'Pago rechazado',
            lines: ['Lo sentimos, tu pago no fue aprobado.', `Referencia: ${transaction.reference}`,
                transaction.status_message || 'Por favor intenta con otro método de pago.']
        },
        PENDING: {
            mod: 'pending', icon: '⏳', title: 'Pago pendiente',
            lines: ['Tu pago está siendo procesado.', `Referencia: ${transaction.reference}`,
                'Te notificaremos cuando se confirme el pago.']
        }
    };
    const state = states[transaction.status] || {
        mod: 'pending', icon: '?', title: 'Estado del pago',
        lines: [`Estado: ${transaction.status}`, `Referencia: ${transaction.reference}`]
    };

    // Se construye con nodos de texto: los datos de la transacción nunca se interpretan como HTML
    const box = document.createElement('div');
    box.className = `pay-result pay-result--${state.mod}`;
    const icon = document.createElement('div');
    icon.className = 'pay-result__icon';
    icon.textContent = state.icon;
    const title = document.createElement('h2');
    title.textContent = state.title;
    box.append(icon, title);
    state.lines.forEach(text => {
        const p = document.createElement('p');
        p.textContent = text;
        box.append(p);
    });
    const close = document.createElement('button');
    close.type = 'button';
    close.className = 'btn btn--primary';
    close.textContent = 'Cerrar';
    close.addEventListener('click', () => closeModal('payment-result'));
    box.append(close);

    document.getElementById('payment-result-content').replaceChildren(box);
    openModal('payment-result');
}
