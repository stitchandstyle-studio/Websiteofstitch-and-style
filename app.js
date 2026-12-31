// STITCH & STYLE — Interactive Application Logic

const services = [
    {
        id: 1,
        category: 'ladies',
        name: 'Ladies 3-Piece Lawn/Cotton Suit',
        price: 1800,
        days: '5-7 Days',
        desc: 'Complete stitching of kameez, shalwar/trouser, and dupatta edging (pico/piping).',
        img: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=80'
    },
    {
        id: 2,
        category: 'ladies',
        name: 'Bridal / Party Wear Maxi Stitching',
        price: 6500,
        days: '10-14 Days',
        desc: 'Detailed lining, can-can finishing, custom neckline, and hand-tacked borders.',
        img: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80'
    },
    {
        id: 3,
        category: 'gents',
        name: 'Gents Shalwar Kameez (Standard)',
        price: 1500,
        days: '4-6 Days',
        desc: 'Crisp collar, custom cuff design, double-stitched seams, and side pockets.',
        img: 'https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?auto=format&fit=crop&w=800&q=80'
    },
    {
        id: 4,
        category: 'gents',
        name: 'Bespoke 2-Piece Coat & Trouser',
        price: 8500,
        days: '12-15 Days',
        desc: 'Canvas-fused tailored blazer with silk lining and slim-fit formal trousers.',
        img: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80'
    },
    {
        id: 5,
        category: 'kids',
        name: 'Kids Festive Shalwar Kameez',
        price: 1100,
        days: '3-5 Days',
        desc: 'Comfortable breathable finishing specially tailored for children aged 2-12.',
        img: 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=800&q=80'
    },
    {
        id: 6,
        category: 'kids',
        name: 'Kids Party Frock / Waistcoat Set',
        price: 1600,
        days: '5-7 Days',
        desc: 'Soft cotton lining, neat pleats, and custom button details for festive events.',
        img: 'https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?auto=format&fit=crop&w=800&q=80'
    }
];

let cart = JSON.parse(localStorage.getItem('ss_cart')) || [];
let profiles = JSON.parse(localStorage.getItem('ss_profiles')) || [];
let orders = JSON.parse(localStorage.getItem('ss_orders')) || {
    'SS-2026-1042': { customer: 'Ayesha Khan', item: 'Ladies 3-Piece Suit', stage: 2, date: '28 Dec 2026' },
    'SS-2026-1088': { customer: 'Ali Raza', item: 'Bespoke 2-Piece Coat', stage: 3, date: '26 Dec 2026' }
};
let currentUnit = 'in';
let currentFilter = 'all';
let wishlist = JSON.parse(localStorage.getItem('ss_wishlist')) || [];

// Render Services
function renderServices(filter = 'all') {
    currentFilter = filter;
    const grid = document.getElementById('services-grid');
    let filtered = filter === 'all' ? [...services] : services.filter(s => s.category === filter);
    const term = (document.getElementById('service-search')?.value || '').trim().toLowerCase();
    filtered = filtered.filter(s => `${s.name} ${s.desc} ${s.category}`.toLowerCase().includes(term));
    const sort = document.getElementById('service-sort')?.value || 'featured';
    if (sort === 'low') filtered.sort((a,b) => a.price-b.price);
    if (sort === 'high') filtered.sort((a,b) => b.price-a.price);
    if (sort === 'quick') filtered.sort((a,b) => parseInt(a.days)-parseInt(b.days));
    document.getElementById('service-count').innerText = `${filtered.length} stitching service(s) found`;
    document.getElementById('wishlist-count').innerText = wishlist.length;
    if (!filtered.length) { grid.innerHTML = '<p class="col-span-full text-center text-slate-400 py-12">No services found. Try another search.</p>'; return; }
    grid.innerHTML = filtered.map(s => `
        <div class="service-card bg-[#0B1120] border border-slate-800 rounded-2xl overflow-hidden hover:border-amber-500/60 transition group flex flex-col">
            <div class="relative h-56 overflow-hidden">
                <img src="${s.img}" alt="${s.name}" class="w-full h-full object-cover group-hover:scale-105 transition duration-500">
                <span class="absolute top-3 left-3 px-3 py-1 rounded-full bg-slate-950/80 backdrop-blur text-amber-400 text-xs font-bold uppercase">${s.category}</span>
                <span class="absolute top-3 right-3 px-3 py-1 rounded-full bg-blue-950/90 text-blue-200 text-xs font-semibold">${s.days}</span>
                <button onclick="toggleWishlist(${s.id})" aria-label="Save service" class="absolute bottom-3 right-3 w-10 h-10 rounded-full bg-slate-950/85 text-rose-300 hover:bg-rose-500 hover:text-white transition"><i class="fa-${wishlist.includes(s.id) ? 'solid' : 'regular'} fa-heart"></i></button>
            </div>
            <div class="p-6 flex-1 flex flex-col">
                <h3 class="font-bold text-lg text-white mb-2">${s.name}</h3>
                <p class="text-slate-400 text-sm mb-4 flex-1">${s.desc}</p>
                <div class="flex items-center justify-between pt-4 border-t border-slate-800">
                    <div>
                        <span class="text-xs text-slate-500 block">Stitching Rate</span>
                        <span class="text-xl font-bold text-amber-400">Rs. ${s.price.toLocaleString()}</span>
                    </div>
                    <button onclick="addToCart(${s.id})" class="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-sm font-bold transition flex items-center gap-2">
                        <i class="fa-solid fa-plus"></i> Add
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function updateServiceView() { renderServices(currentFilter); }

function toggleWishlist(id) {
    wishlist = wishlist.includes(id) ? wishlist.filter(x => x !== id) : [...wishlist, id];
    localStorage.setItem('ss_wishlist', JSON.stringify(wishlist));
    renderServices(currentFilter);
    showToast(wishlist.includes(id) ? 'Service saved to your wishlist.' : 'Removed from saved services.');
}

function showWishlist() {
    const saved = services.filter(s => wishlist.includes(s.id));
    if (!saved.length) return showToast('Your saved services list is empty.');
    const names = saved.map(s => s.name).join(' • ');
    showToast(`Saved: ${names}`);
}

function filterServices(cat) {
    document.querySelectorAll('.filter-btn').forEach(btn => {
        if (btn.dataset.cat === cat) {
            btn.className = 'filter-btn active px-6 py-2.5 rounded-full text-sm font-semibold border border-amber-500 bg-amber-500 text-slate-950 transition';
        } else {
            btn.className = 'filter-btn px-6 py-2.5 rounded-full text-sm font-semibold border border-slate-700 bg-slate-800/70 text-slate-300 hover:border-amber-500 transition';
        }
    });
    renderServices(cat);
}

// Cart Functions
function addToCart(id) {
    const item = services.find(s => s.id === id);
    cart.push({ ...item, cartId: Date.now() });
    localStorage.setItem('ss_cart', JSON.stringify(cart));
    renderCart();
    showToast(`Added "${item.name}" to cart!`);
}

function removeFromCart(cartId) {
    cart = cart.filter(i => i.cartId !== cartId);
    localStorage.setItem('ss_cart', JSON.stringify(cart));
    renderCart();
}

function renderCart() {
    const container = document.getElementById('cart-items');
    document.getElementById('cart-badge').innerText = cart.length;
    if (cart.length === 0) {
        container.innerHTML = '<p class="text-slate-400 text-sm text-center py-10">Your cart is empty.</p>';
        document.getElementById('cart-total').innerText = 'Rs. 0';
        return;
    }
    let subtotal = cart.reduce((sum, i) => sum + i.price, 0);
    if (document.getElementById('opt-pickup').checked) subtotal += 300;
    if (document.getElementById('opt-express').checked) subtotal += 1000;

    container.innerHTML = cart.map(i => `
        <div class="flex items-center justify-between bg-slate-900 border border-slate-800 rounded-xl p-3.5">
            <div>
                <p class="font-semibold text-sm text-white">${i.name}</p>
                <p class="text-xs text-amber-400">Rs. ${i.price.toLocaleString()}</p>
            </div>
            <button onclick="removeFromCart(${i.cartId})" class="text-slate-500 hover:text-red-400 p-2"><i class="fa-solid fa-trash"></i></button>
        </div>
    `).join('');
    document.getElementById('cart-total').innerText = `Rs. ${subtotal.toLocaleString()}`;
}

function toggleCart() {
    const drawer = document.getElementById('cart-drawer');
    const overlay = document.getElementById('cart-overlay');
    drawer.classList.toggle('translate-x-full');
    overlay.classList.toggle('hidden');
}

function checkout() {
    if (cart.length === 0) return showToast('Your cart is empty!');
    const newId = 'SS-2026-' + Math.floor(1000 + Math.random() * 9000);
    orders[newId] = {
        customer: profiles[0]?.name || 'Guest Customer',
        item: cart.map(i => i.name).join(', '),
        stage: 0,
        date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
    };
    localStorage.setItem('ss_orders', JSON.stringify(orders));
    cart = [];
    localStorage.setItem('ss_cart', JSON.stringify(cart));
    renderCart();
    toggleCart();
    showToast(`Order placed! Tracking ID: ${newId}`);
    quickTrack(newId);
    document.getElementById('tracking').scrollIntoView({ behavior: 'smooth' });
}

// Measurements
function setUnit(unit) {
    currentUnit = unit;
    document.querySelectorAll('.unit-label').forEach(el => el.innerText = unit);
    document.getElementById('unit-in').className = unit === 'in' ? 'px-4 py-1 rounded-md text-xs font-bold bg-amber-500 text-slate-950' : 'px-4 py-1 rounded-md text-xs font-bold text-slate-400';
    document.getElementById('unit-cm').className = unit === 'cm' ? 'px-4 py-1 rounded-md text-xs font-bold bg-amber-500 text-slate-950' : 'px-4 py-1 rounded-md text-xs font-bold text-slate-400';
}

document.getElementById('measurement-form').addEventListener('submit', e => {
    e.preventDefault();
    const profile = {
        name: document.getElementById('m-name').value,
        cat: document.getElementById('m-cat').value,
        unit: currentUnit,
        length: document.getElementById('m-length').value,
        chest: document.getElementById('m-chest').value,
        shoulder: document.getElementById('m-shoulder').value,
        sleeve: document.getElementById('m-sleeve').value,
        waist: document.getElementById('m-waist').value,
        trouser: document.getElementById('m-trouser').value
    };
    profiles.unshift(profile);
    localStorage.setItem('ss_profiles', JSON.stringify(profiles));
    renderProfiles();
    e.target.reset();
    showToast('Measurement profile saved!');
});

function renderProfiles() {
    const list = document.getElementById('saved-profiles-list');
    if (profiles.length === 0) return;
    list.innerHTML = profiles.map(p => `
        <div class="bg-slate-900 border border-slate-800 rounded-xl p-4 text-sm">
            <div class="flex justify-between font-bold text-white mb-1">
                <span>${p.name}</span>
                <span class="text-xs px-2 py-0.5 rounded bg-amber-500/20 text-amber-400">${p.cat}</span>
            </div>
            <p class="text-xs text-slate-400">Len: ${p.length}${p.unit} | Chest: ${p.chest}${p.unit} | Shoulder: ${p.shoulder}${p.unit} | Sleeve: ${p.sleeve}${p.unit}</p>
        </div>
    `).join('');
}

// Order Tracking
const stages = ['Order Received', 'Fabric Cutting', 'Stitching in Progress', 'Quality Check & Press', 'Ready for Delivery'];
function quickTrack(id) {
    document.getElementById('track-input').value = id;
    trackOrder();
}
function trackOrder() {
    const id = document.getElementById('track-input').value.trim().toUpperCase();
    const res = document.getElementById('tracking-result');
    const order = orders[id];
    if (!order) {
        res.classList.remove('hidden');
        res.innerHTML = `<p class="text-red-400 text-center">No order found with Tracking ID <strong>${id}</strong>.</p>`;
        return;
    }
    res.classList.remove('hidden');
    res.innerHTML = `
        <div class="flex flex-wrap justify-between gap-2 pb-4 mb-6 border-b border-slate-800">
            <div>
                <p class="text-xs text-slate-400">Order ID</p>
                <p class="text-lg font-bold text-amber-400">${id}</p>
            </div>
            <div>
                <p class="text-xs text-slate-400">Customer</p>
                <p class="font-semibold text-white">${order.customer}</p>
            </div>
            <div>
                <p class="text-xs text-slate-400">Order Date</p>
                <p class="font-semibold text-white">${order.date}</p>
            </div>
        </div>
        <p class="text-sm text-slate-300 mb-6"><strong>Service:</strong> ${order.item}</p>
        <div class="grid sm:grid-cols-5 gap-3">
            ${stages.map((st, idx) => `
                <div class="p-3 rounded-xl border text-center ${idx <= order.stage ? 'bg-amber-500/10 border-amber-500 text-amber-300' : 'bg-slate-900 border-slate-800 text-slate-500'}">
                    <div class="text-xs font-bold mb-1">Step ${idx + 1}</div>
                    <div class="text-[11px]">${st}</div>
                </div>
            `).join('')}
        </div>
    `;
}

// Appointment booking (browser demo using localStorage)
function bookAppointment(e) {
    e.preventDefault();
    const date = document.getElementById('a-date').value;
    if (date < new Date().toISOString().slice(0, 10)) return showToast('Please choose today or a future date.');
    const booking = {
        id: 'APT-' + Date.now().toString().slice(-6),
        name: document.getElementById('a-name').value.trim(),
        phone: document.getElementById('a-phone').value.trim(),
        date, time: document.getElementById('a-time').value,
        service: document.getElementById('a-service').value,
        notes: document.getElementById('a-notes').value.trim()
    };
    const bookings = JSON.parse(localStorage.getItem('ss_appointments') || '[]');
    bookings.push(booking);
    localStorage.setItem('ss_appointments', JSON.stringify(bookings));
    const box = document.getElementById('appointment-confirmation');
    box.classList.remove('hidden');
    box.innerHTML = `<strong>Appointment request saved!</strong><br>Reference: ${booking.id}<br>${booking.date} at ${booking.time}. This is a front-end demo confirmation.`;
    e.target.reset();
    showToast('Appointment request saved successfully.');
}

// Contact & Helpers
function submitContact(e) {
    e.preventDefault();
    showToast('Inquiry sent! We will contact you shortly.');
    e.target.reset();
}
function toggleMobileMenu() {
    document.getElementById('mobile-menu').classList.toggle('hidden');
}
function showToast(msg) {
    const t = document.getElementById('toast');
    t.innerText = msg;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 3000);
}

// Init
document.getElementById('a-date').min = new Date().toISOString().slice(0, 10);
renderServices();
renderCart();
renderProfiles();
