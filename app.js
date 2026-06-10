// --- MOCK DATA ---
const defaultCauses = [
    {
        id: '1',
        title: 'Reforestación del Parque Central',
        tag: 'Medio Ambiente',
        image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        descShort: 'Necesitamos 100 árboles para recuperar el pulmón de nuestra ciudad tras el incendio.',
        descLong: 'El mes pasado, un incendio devastó más del 30% del Parque Central. Este parque es el único espacio verde para 50,000 residentes. Buscamos apoyo para comprar árboles nativos, tierra fértil y herramientas. También necesitamos voluntarios para la jornada de plantación el próximo mes. Tu apoyo no solo recupera el paisaje, sino que mejora la calidad del aire para toda la comunidad.',
        supporters: 342,
        goal: 500
    },
    {
        id: '2',
        title: 'Internet Gratis para la Escuela Rural San José',
        tag: 'Educación',
        image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        descShort: 'Instalación de antena satelital para que 120 niños puedan acceder a educación online.',
        descLong: 'La Escuela Rural San José no tiene acceso a internet. Los niños caminan horas para llegar a un ciber café. Con tu donación y firma, presionaremos a las autoridades locales y compraremos el equipo inicial para darles conexión satelital. La educación no debe ser un privilegio geográfico.',
        supporters: 890,
        goal: 1000
    },
    {
        id: '3',
        title: 'Comedor Comunitario "Manos Llenas"',
        tag: 'Alimentación',
        image: 'https://images.unsplash.com/photo-1593113563332-6a461d5952f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        descShort: 'Garantizando un plato de comida caliente diario para 50 personas mayores en abandono.',
        descLong: 'Nuestro comedor opera en un garaje prestado. Necesitamos donaciones para mantener el abastecimiento de alimentos y voluntarios que ayuden a cocinar y servir de lunes a viernes. Tu firma también nos ayuda a pedir un local al municipio.',
        supporters: 156,
        goal: 300
    },
    {
        id: '4',
        title: 'Limpieza del Río Norte',
        tag: 'Medio Ambiente',
        image: 'https://images.unsplash.com/photo-1618477461853-cf6ed80f4773?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        descShort: 'Jornada de recolección de plásticos en las riberas del río.',
        descLong: 'El río Norte se ha convertido en un vertedero clandestino. Organizaremos jornadas de limpieza de fines de semana. Necesitamos donaciones para equipo de protección (guantes, botas, bolsas) y voluntarios para el trabajo duro.',
        supporters: 512,
        goal: 1000
    },
    {
        id: '5',
        title: 'Becas para Niñas en Tecnología',
        tag: 'Educación',
        image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        descShort: 'Buscamos financiar laptops y cursos de programación para niñas.',
        descLong: 'Queremos cerrar la brecha de género en la tecnología. Tu aporte nos ayudará a comprar 20 laptops y pagar suscripciones a plataformas de aprendizaje de programación para niñas de secundarias públicas.',
        supporters: 1024,
        goal: 5000
    },
    {
        id: '6',
        title: 'Refugio para Animales Rescatados',
        tag: 'Medio Ambiente',
        image: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        descShort: 'Construcción de perreras y compra de alimento para perros abandonados.',
        descLong: 'El refugio local se quedó sin presupuesto. Necesitamos tu ayuda para comprar bultos de comida y reparar las rejas dañadas por las recientes lluvias.',
        supporters: 120,
        goal: 800
    },
    {
        id: '7',
        title: 'Medicinas para la Clínica del Barrio',
        tag: 'Salud',
        image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        descShort: 'Abastecimiento de insumos básicos para primeros auxilios.',
        descLong: 'La clínica no tiene gasas, alcohol, ni analgésicos básicos. Buscamos donaciones para surtir la farmacia comunitaria de manera urgente.',
        supporters: 45,
        goal: 1500
    }
];

let saved = JSON.parse(localStorage.getItem('savedCauses'));
// Si el usuario tenía menos de 7 causas (las antiguas), sobreescribimos para asegurar que vea el nuevo contenido.
if (!saved || saved.length < 7) {
    saved = defaultCauses;
    localStorage.setItem('savedCauses', JSON.stringify(saved));
}
let mockCauses = saved;

// --- STATE MANAGEMENT ---
let currentUser = null; // { name: 'Juan', email: 'juan@test.com' }
let currentView = 'home';
let currentCauseId = null;
let currentSearchQuery = '';
let currentTagFilter = 'Todos';
let userLikes = JSON.parse(localStorage.getItem('userLikes')) || [];
let userSupportedCauses = JSON.parse(localStorage.getItem('userSupportedCauses')) || [];
let pendingAction = null; // Para guardar la acción que el usuario quería hacer antes del login
let pendingCauseId = null; // Para guardar la causa sobre la que quería actuar
let pendingPaymentCauseId = null; // Para guardar la causa en donaciones

// --- INITIALIZATION ---
document.addEventListener('DOMContentLoaded', () => {
    checkLocalSession();
    renderNavbar();
    navigateTo('home');
});

// --- ROUTING / RENDER VIEWS ---
function navigateTo(view, causeId = null) {
    currentView = view;
    currentCauseId = causeId;
    const main = document.getElementById('app-content');
    
    if (view === 'home') {
        main.innerHTML = renderHome();
    } else if (view === 'cause') {
        const cause = mockCauses.find(c => c.id === causeId);
        if(cause) main.innerHTML = renderCauseDetail(cause);
    } else if (view === 'create') {
        main.innerHTML = renderCreateCause();
    }
    window.scrollTo(0, 0);
}

function renderHome() {
    let html = `
        <div class="page-header">
            <span class="sub-tag">COMUNIDAD</span>
            <h1>El impacto real no es transaccional. <br><em>Se construye con el tiempo.</em></h1>
            <p>No buscamos visibilidad por vanidad. Cada causa es elegida por su urgencia — no por estatus.</p>
            <button class="btn-apply" onclick="document.getElementById('auth-modal').classList.remove('hidden')">Aplicar</button>
        </div>
        
        <div class="filters-section">
            <input type="text" id="search-input" class="search-bar" placeholder="Buscar causas por título o descripción..." oninput="handleSearch(event)" value="${currentSearchQuery}">
            <div class="filter-pills">
                ${['Todos', 'Medio Ambiente', 'Educación', 'Social', 'Salud', 'Política', 'Infraestructura', 'Alimentación'].map(tag => `
                    <button class="filter-btn ${currentTagFilter === tag ? 'active' : ''}" onclick="handleFilter('${tag}')">${tag}</button>
                `).join('')}
            </div>
        </div>
        
        <div id="grid-container">
            ${renderCausesGrid()}
        </div>
    `;
    
    // Devolver el foco al buscador si estaba escribiendo
    setTimeout(() => {
        const searchInput = document.getElementById('search-input');
        if (searchInput && currentSearchQuery !== '') {
            searchInput.focus();
            searchInput.setSelectionRange(searchInput.value.length, searchInput.value.length);
        }
    }, 0);

    return html;
}

function renderCausesGrid() {
    let html = '<div class="causes-grid">';
    
    const filteredCauses = mockCauses.filter(cause => {
        const matchesSearch = cause.title.toLowerCase().includes(currentSearchQuery.toLowerCase()) || cause.descShort.toLowerCase().includes(currentSearchQuery.toLowerCase());
        const matchesTag = currentTagFilter === 'Todos' || cause.tag === currentTagFilter;
        return matchesSearch && matchesTag;
    });

    if (filteredCauses.length === 0) {
        return '<p style="text-align:center; width:100%; color:var(--text-muted); margin-top: 3rem;">No se encontraron causas con estos filtros.</p>';
    }
    
    filteredCauses.forEach((cause, index) => {
        html += `
            <div class="cause-card" style="--rotation-index: ${index};" onclick="navigateTo('cause', '${cause.id}')">
                <img src="${cause.image}" alt="${cause.title}" class="cause-image">
                <div class="cause-content">
                    <span class="cause-tag">${cause.tag}</span>
                    <h3 class="cause-title">${cause.title}</h3>
                    <p class="cause-desc">${cause.descShort}</p>
                    <div class="cause-meta">
                        <span><i class="fa-solid fa-users"></i> ${cause.supporters} apoyan</span>
                    </div>
                </div>
            </div>
        `;
    });
    
    html += `</div>`;
    return html;
}

function handleSearch(e) {
    currentSearchQuery = e.target.value;
    document.getElementById('grid-container').innerHTML = renderCausesGrid();
}

function handleFilter(tag) {
    currentTagFilter = tag;
    navigateTo('home');
}

function renderCauseDetail(cause) {
    const isLiked = userLikes.includes(cause.id);
    
    return `
        <div class="detail-view">
            <button class="btn-secondary" onclick="navigateTo('home')" style="margin-bottom: 1.5rem;">
                <i class="fa-solid fa-arrow-left"></i> Volver a causas
            </button>
            
            <img src="${cause.image}" alt="${cause.title}" class="detail-image">
            
            <div class="detail-layout">
                <div class="detail-content">
                    <span class="cause-tag" style="font-size:1rem;">${cause.tag}</span>
                    <h1>${cause.title}</h1>
                    <div class="detail-text">${cause.descLong}</div>
                </div>
                
                <div class="action-panel">
                    <h3>Muestra tu apoyo</h3>
                    <div class="stats-box">
                        <div class="stats-number" id="supporter-count">${cause.supporters}</div>
                        <div style="color: var(--text-muted);">Personas se han sumado</div>
                    </div>
                    
                    <div class="action-buttons">
                        <button class="action-btn btn-like ${isLiked ? 'active' : ''}" onclick="toggleLike('${cause.id}')" id="btn-like">
                            <i class="fa-${isLiked ? 'solid' : 'regular'} fa-heart"></i> 
                            ${isLiked ? 'Te importa' : 'Me importa'}
                        </button>
                        
                        <button class="action-btn btn-sign" onclick="requireAuth('sign', '${cause.id}')">
                            <i class="fa-solid fa-pen-nib"></i> Firmar Petición
                        </button>
                        
                        <button class="action-btn btn-donate" onclick="requireAuth('donate', '${cause.id}')">
                            <i class="fa-solid fa-hand-holding-dollar"></i> Donar
                        </button>
                        
                        <button class="action-btn btn-volunteer" onclick="requireAuth('volunteer', '${cause.id}')">
                            <i class="fa-solid fa-handshake-angle"></i> Ser Voluntario
                        </button>
                    </div>
                </div>
            </div>
        </div>
        ${renderRelatedCauses(cause)}
    `;
}

function renderRelatedCauses(currentCause) {
    const related = mockCauses.filter(c => c.tag === currentCause.tag && c.id !== currentCause.id).slice(0, 3);
    
    if (related.length === 0) return '';
    
    let html = `
        <div class="related-section" style="margin-top: 4rem; padding-top: 2rem; border-top: 1px solid rgba(0,0,0,0.1);">
            <h3 style="margin-bottom: 1.5rem;">Causas relacionadas (${currentCause.tag})</h3>
            <div class="causes-grid" style="grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));">
    `;
    
    related.forEach((cause, index) => {
        html += `
            <div class="cause-card" style="--rotation-index: ${index};" onclick="navigateTo('cause', '${cause.id}')">
                <img src="${cause.image}" alt="${cause.title}" class="cause-image" style="height: 150px;">
                <div class="cause-content" style="padding: 1rem;">
                    <h3 class="cause-title" style="font-size: 1rem;">${cause.title}</h3>
                </div>
            </div>
        `;
    });
    
    html += `</div></div>`;
    return html;
}

// --- ACTIONS LÓGICA ---
function toggleLike(causeId) {
    const idx = userLikes.indexOf(causeId);
    let isLiked = false;
    
    if (idx > -1) {
        userLikes.splice(idx, 1);
    } else {
        userLikes.push(causeId);
        isLiked = true;
    }
    
    localStorage.setItem('userLikes', JSON.stringify(userLikes));
    
    // Update UI if in detail view
    if (currentView === 'cause' && currentCauseId === causeId) {
        const btn = document.getElementById('btn-like');
        if (isLiked) {
            btn.classList.add('active');
            btn.innerHTML = '<i class="fa-solid fa-heart"></i> Te importa';
            showToast('¡Gracias por mostrar tu empatía!');
            updateSupporters(1);
        } else {
            btn.classList.remove('active');
            btn.innerHTML = '<i class="fa-regular fa-heart"></i> Me importa';
            updateSupporters(-1);
        }
    }
}

function updateSupporters(change) {
    const countEl = document.getElementById('supporter-count');
    if(countEl) {
        let current = parseInt(countEl.innerText);
        countEl.innerText = current + change;
        
        // Efecto visual rápido
        countEl.style.transform = 'scale(1.2)';
        setTimeout(() => countEl.style.transform = 'scale(1)', 200);
    }
}

function requireAuth(actionType, causeId) {
    if (currentUser) {
        executeAction(actionType, causeId);
    } else {
        pendingAction = actionType;
        pendingCauseId = causeId;
        document.getElementById('auth-modal').classList.remove('hidden');
    }
}

function executeAction(actionType, causeId) {
    if (actionType === 'donate') {
        pendingPaymentCauseId = causeId;
        document.getElementById('payment-modal').classList.remove('hidden');
        return; // Detenemos aquí, la confirmación ocurre tras pagar
    }

    let msg = '';
    switch(actionType) {
        case 'sign': msg = '¡Gracias por firmar! Tu voz cuenta.'; break;
        case 'volunteer': msg = '¡Genial! Los organizadores te contactarán pronto.'; break;
    }
    showToast(msg);
    
    const actionKey = actionType + '_' + causeId;
    if (!userSupportedCauses.includes(actionKey)) {
        userSupportedCauses.push(actionKey);
        localStorage.setItem('userSupportedCauses', JSON.stringify(userSupportedCauses));
        updateSupporters(1);
    }
}

function handlePayment(e) {
    e.preventDefault();
    
    // Simular procesamiento del pago
    closePaymentModal();
    showToast('¡Donación procesada con éxito! Gracias por tu generosidad.');
    
    const actionKey = 'donate_' + pendingPaymentCauseId;
    if (!userSupportedCauses.includes(actionKey)) {
        userSupportedCauses.push(actionKey);
        localStorage.setItem('userSupportedCauses', JSON.stringify(userSupportedCauses));
        
        if (currentView === 'cause' && currentCauseId === pendingPaymentCauseId) {
            updateSupporters(1);
        }
    }
    pendingPaymentCauseId = null;
}

function closePaymentModal() {
    document.getElementById('payment-modal').classList.add('hidden');
    pendingPaymentCauseId = null;
    document.getElementById('payment-form').reset();
}

// --- AUTH LÓGICA ---
function checkLocalSession() {
    const stored = localStorage.getItem('mockUser');
    if (stored) {
        currentUser = JSON.parse(stored);
    }
}

function handleAuth(e) {
    e.preventDefault();
    const name = document.getElementById('auth-name').value;
    const email = document.getElementById('auth-email').value;
    
    let role = 'supporter';
    const roleRadios = document.getElementsByName('role');
    for (let i = 0; i < roleRadios.length; i++) {
        if (roleRadios[i].checked) {
            role = roleRadios[i].value;
            break;
        }
    }
    
    currentUser = { name, email, role };
    localStorage.setItem('mockUser', JSON.stringify(currentUser));
    
    closeAuthModal();
    renderNavbar();
    showToast(`Bienvenido, ${name}`);
    
    if (pendingAction) {
        executeAction(pendingAction, pendingCauseId);
        pendingAction = null;
        pendingCauseId = null;
    }
}

function logout() {
    if (confirm("¿Estás seguro de que deseas cerrar sesión?")) {
        currentUser = null;
        localStorage.removeItem('mockUser');
        renderNavbar();
        showToast('Has cerrado sesión');
        navigateTo('home');
    }
}

function closeAuthModal() {
    document.getElementById('auth-modal').classList.add('hidden');
    pendingAction = null;
    pendingCauseId = null;
}

function renderNavbar() {
    const navActions = document.getElementById('nav-auth');
    if (currentUser) {
        let createBtn = '';
        if (currentUser.role === 'creator') {
            createBtn = `<button class="btn-primary" onclick="navigateTo('create')" style="margin-right: 1.5rem; border: 1px solid var(--text-main);">+ Publicar Causa</button>`;
        }
        
        navActions.innerHTML = `
            ${createBtn}
            <span class="user-greeting">Hola, ${currentUser.name}</span>
            <button class="btn-secondary" onclick="logout()" style="padding: 0.5rem 1rem; font-size: 0.85rem;">Salir</button>
        `;
    } else {
        navActions.innerHTML = `
            <button class="btn-primary" onclick="document.getElementById('auth-modal').classList.remove('hidden')">
                Iniciar Sesión
            </button>
        `;
    }
}

// --- CREAR CAUSA ---
function renderCreateCause() {
    return `
        <div class="detail-view" style="max-width: 600px; margin: 4rem auto;">
            <button class="btn-secondary" onclick="navigateTo('home')" style="margin-bottom: 2rem;">
                Volver
            </button>
            <h1 style="font-size: 2.5rem; margin-bottom: 1rem;">Publicar nueva causa</h1>
            <p style="color: var(--text-muted); margin-bottom: 3rem;">Comparte el problema de tu comunidad para empezar a recibir apoyo de simpatizantes.</p>
            
            <form id="create-form" class="form-container" onsubmit="handleCreateCause(event)">
                <div class="form-group">
                    <label>Título de la causa</label>
                    <input type="text" id="create-title" required placeholder="Ej. Limpieza del Río Local">
                </div>
                <div class="form-group">
                    <label>Categoría</label>
                    <select id="create-tag" required style="padding: 1rem; border: 1px solid rgba(0,0,0,0.1); border-radius: var(--radius-md); font-family: var(--font-body); font-size: 1rem; background: var(--surface);">
                        <option value="" disabled selected>Selecciona una categoría</option>
                        <option value="Medio Ambiente">Medio Ambiente</option>
                        <option value="Educación">Educación</option>
                        <option value="Social">Social</option>
                        <option value="Salud">Salud</option>
                        <option value="Política">Política</option>
                        <option value="Infraestructura">Infraestructura</option>
                        <option value="Alimentación">Alimentación</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>Descripción Corta</label>
                    <input type="text" id="create-desc-short" required placeholder="Resume el problema en una oración">
                </div>
                <div class="form-group">
                    <label>URL de Imagen</label>
                    <input type="url" id="create-image" required placeholder="https://ejemplo.com/imagen.jpg">
                </div>
                <div class="form-group">
                    <label>Descripción Detallada</label>
                    <textarea id="create-desc-long" required rows="6" placeholder="Explica a fondo la situación y cómo el apoyo ayudará..."></textarea>
                </div>
                <button type="submit" class="btn-primary" style="width: 100%; margin-top: 1rem; padding: 1rem;">Publicar Causa</button>
            </form>
        </div>
    `;
}

function handleCreateCause(e) {
    e.preventDefault();
    
    const newCause = {
        id: Date.now().toString(),
        title: document.getElementById('create-title').value,
        tag: document.getElementById('create-tag').value,
        image: document.getElementById('create-image').value,
        descShort: document.getElementById('create-desc-short').value,
        descLong: document.getElementById('create-desc-long').value,
        supporters: 0,
        goal: 1000
    };
    
    mockCauses.unshift(newCause);
    localStorage.setItem('savedCauses', JSON.stringify(mockCauses));
    
    showToast('¡Causa publicada exitosamente!');
    navigateTo('home');
}

// --- UI UTILS ---
function showToast(message) {
    const toast = document.getElementById('toast');
    document.getElementById('toast-message').innerText = message;
    
    toast.classList.remove('hidden');
    toast.classList.remove('hiding');
    
    setTimeout(() => {
        toast.classList.add('hiding');
        setTimeout(() => {
            if(toast.classList.contains('hiding')) {
                toast.classList.add('hidden');
                toast.classList.remove('hiding');
            }
        }, 300);
    }, 3000);
}
