/* script.js */
// --- STATE MANAGEMENT ---
const defaultEvents = [
    { id: 1, name: 'Marriage', img: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=800' },
    { id: 2, name: 'Birthday', img: 'https://images.unsplash.com/photo-1530103862676-de3c9de59f9e?auto=format&fit=crop&w=800' },
    { id: 3, name: 'Haldi', img: 'https://images.unsplash.com/photo-1610174092790-21d7b38d3ad4?auto=format&fit=crop&w=800' },
    { id: 4, name: 'Reception', img: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=800' },
    { id: 5, name: 'Engagement', img: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=800' },
    { id: 6, name: 'Housewarming', img: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800' },
    { id: 7, name: 'Funeral Ceremony', img: 'https://images.unsplash.com/photo-1596525166412-258162299fd2?auto=format&fit=crop&w=800' },
    { id: 8, name: 'Other Events', img: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=800' }
];

const defaultGallery = [
    { id: 1, src: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=400' },
    { id: 2, src: 'https://images.unsplash.com/photo-1530103862676-de3c9de59f9e?auto=format&fit=crop&w=400' },
    { id: 3, src: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=400' },
    { id: 4, src: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=400' },
    { id: 5, src: 'https://images.unsplash.com/photo-1478146896981-b80fe463b330?auto=format&fit=crop&w=400' },
    { id: 6, src: 'https://images.unsplash.com/photo-1505236858219-8359eb29e329?auto=format&fit=crop&w=400' }
];

const defaultProfile = {
    name: "ANUMALA MANEESH",
    title: "Founder of RVM EVENTS",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400"
};

let eventsData = JSON.parse(localStorage.getItem('rvm_events_new')) || defaultEvents;
let galleryData = JSON.parse(localStorage.getItem('rvm_gallery_new')) || defaultGallery;
let bookingsData = JSON.parse(localStorage.getItem('rvm_bookings_new')) || [];
let ownerProfile = JSON.parse(localStorage.getItem('rvm_owner_profile')) || defaultProfile;

// Save functions
function saveEvents() { localStorage.setItem('rvm_events_new', JSON.stringify(eventsData)); }
function saveGallery() { localStorage.setItem('rvm_gallery_new', JSON.stringify(galleryData)); }
function saveBookings() { localStorage.setItem('rvm_bookings_new', JSON.stringify(bookingsData)); }
function saveProfile() { localStorage.setItem('rvm_owner_profile', JSON.stringify(ownerProfile)); }

// --- DOM ELEMENTS ---
const eventsGrid = document.getElementById('events-grid');
const galleryGrid = document.getElementById('gallery-grid');
const bookingModal = document.getElementById('booking-modal');
const bookingEventTypeInput = document.getElementById('book-event-type');
const bookingEventTitle = document.getElementById('booking-event-title');

// --- RENDERING VIEWS ---
function renderEvents() {
    eventsGrid.innerHTML = '';
    eventsData.forEach(ev => {
        const card = document.createElement('div');
        card.className = 'card fade-in';
        card.innerHTML = `
            <div class="card-img-wrapper">
                <img src="${ev.img}" alt="${ev.name}" class="card-img zoom">
            </div>
            <div class="card-content">
                <h3>${ev.name}</h3>
                <button class="btn btn-gold btn-block glow" onclick="openBooking('${ev.name}')">Book Event</button>
            </div>
        `;
        eventsGrid.appendChild(card);
    });
    setTimeout(initScrollAnimations, 50);
}

function renderGallery() {
    galleryGrid.innerHTML = '';
    galleryData.forEach(img => {
        const div = document.createElement('div');
        div.className = 'gallery-item fade-in';
        div.innerHTML = `<img src="${img.src}" alt="Gallery Image">`;
        galleryGrid.appendChild(div);
    });
}

// --- BOOKING LOGIC ---
window.openBooking = function(eventName) {
    bookingEventTitle.textContent = eventName;
    bookingEventTypeInput.value = eventName;
    bookingModal.classList.add('active');
};

document.getElementById('booking-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const eventType = document.getElementById('book-event-type').value;
    const name = document.getElementById('book-name').value;
    const phone = document.getElementById('book-phone').value;
    const date = document.getElementById('book-date').value;
    const loc = document.getElementById('book-location').value;

    const newBooking = {
        id: Date.now(),
        dateSubmitted: new Date().toLocaleString(),
        eventType, name, phone, date, loc
    };

    bookingsData.unshift(newBooking);
    saveBookings();
    
    alert("Thank you! Your booking request has been received. Our team will contact you within 2 hours.");
    bookingModal.classList.remove('active');
    e.target.reset();

    const msg = `Hello RVM EVENTS%0AI want to book an event%0AEvent Type: ${eventType}%0AName: ${name}%0APhone: ${phone}%0AEvent Date: ${date}%0ALocation: ${loc}`;
    window.open(`https://wa.me/9177545582?text=${msg}`, '_blank');
});

// --- CONTACT LOGIC ---
document.getElementById('contact-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('contact-name').value;
    const phone = document.getElementById('contact-phone').value;
    const email = document.getElementById('contact-email').value;
    const eventType = document.getElementById('contact-event').value;
    const msg = document.getElementById('contact-msg').value;

    const waMsg = `Hello RVM EVENTS%0AContact Inquiry:%0AName: ${name}%0APhone: ${phone}%0AEmail: ${email}%0AEvent Type: ${eventType}%0AMessage: ${msg}`;
    window.open(`https://wa.me/9177545582?text=${waMsg}`, '_blank');
    e.target.reset();
});

// --- ADMIN LOGIC ---
const adminLoginModal = document.getElementById('admin-login-modal');
const adminDashboardModal = document.getElementById('admin-dashboard-modal');
let editingEventId = null;

// Password Visibility Logic
const togglePassword = document.getElementById('toggle-password');
const adminPass = document.getElementById('admin-pass');
let passwordTimeout;

togglePassword.addEventListener('click', () => {
    if (adminPass.type === 'password') {
        adminPass.type = 'text';
        togglePassword.classList.remove('fa-eye');
        togglePassword.classList.add('fa-eye-slash');
        
        clearTimeout(passwordTimeout);
        passwordTimeout = setTimeout(() => {
            adminPass.type = 'password';
            togglePassword.classList.remove('fa-eye-slash');
            togglePassword.classList.add('fa-eye');
        }, 5000);
    } else {
        adminPass.type = 'password';
        togglePassword.classList.remove('fa-eye-slash');
        togglePassword.classList.add('fa-eye');
        clearTimeout(passwordTimeout);
    }
});

document.getElementById('admin-login-link').addEventListener('click', (e) => {
    e.preventDefault();
    adminLoginModal.classList.add('active');
});

document.getElementById('admin-login-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const user = document.getElementById('admin-user').value;
    const pass = document.getElementById('admin-pass').value;

    if (user === 'maneesh' && pass === '9177545582') {
        adminLoginModal.classList.remove('active');
        document.getElementById('admin-error').style.display = 'none';
        adminDashboardModal.classList.add('active');
        renderAdmin();
    } else {
        document.getElementById('admin-error').style.display = 'block';
    }
    e.target.reset();
});

document.getElementById('admin-logout').addEventListener('click', () => {
    adminDashboardModal.classList.remove('active');
});

// Admin Tabs
document.querySelectorAll('.admin-tab').forEach(btn => {
    btn.addEventListener('click', () => {
        if(btn.id === 'admin-logout') return;
        document.querySelectorAll('.admin-tab').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.admin-panel').forEach(p => p.style.display = 'none');
        btn.classList.add('active');
        document.getElementById(btn.dataset.target).style.display = 'block';
    });
});

// --- IMAGE UPLOAD LOGIC ---
function bindImageInput(urlInputId, fileInputId, previewId, finalInputId) {
    const urlInput = document.getElementById(urlInputId);
    const fileInput = document.getElementById(fileInputId);
    const preview = document.getElementById(previewId);
    const finalInput = document.getElementById(finalInputId);

    function updatePreview(src) {
        if(src) {
            preview.src = src;
            preview.style.display = 'block';
            finalInput.value = src;
        } else {
            preview.style.display = 'none';
            finalInput.value = '';
        }
    }

    urlInput.addEventListener('input', () => {
        if(urlInput.value) {
            fileInput.value = ''; 
            updatePreview(urlInput.value);
        } else {
            updatePreview('');
        }
    });

    fileInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if(file) {
            urlInput.value = ''; 
            const reader = new FileReader();
            reader.onload = (evt) => updatePreview(evt.target.result);
            reader.readAsDataURL(file);
        } else {
             updatePreview(urlInput.value);
        }
    });
}

bindImageInput('event-url', 'event-file', 'event-preview', 'new-event-image');
bindImageInput('gallery-url', 'gallery-file', 'gallery-preview', 'new-gallery-image');
bindImageInput('owner-url', 'owner-file', 'owner-preview', 'edit-owner-image');

// Utility function to manually set image (useful for editing and profile render)
function setCustomImageInputs(urlInputId, fileInputId, previewId, finalInputId, src) {
    document.getElementById(urlInputId).value = '';
    document.getElementById(fileInputId).value = '';
    document.getElementById(finalInputId).value = src;
    const preview = document.getElementById(previewId);
    if(src) {
        preview.src = src;
        preview.style.display = 'block';
    } else {
        preview.src = '';
        preview.style.display = 'none';
    }
}


// Admin Renders
function renderAdmin() {
    renderAdminEvents();
    renderAdminGallery();
    renderAdminBookings();
}

function renderAdminEvents() {
    const list = document.getElementById('admin-events-list');
    list.innerHTML = '';
    eventsData.forEach(ev => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td><img src="${ev.img}" alt=""></td>
            <td>${ev.name}</td>
            <td>
                <button class="btn btn-outline btn-small" onclick="editEvent(${ev.id})">Edit</button>
                <button class="btn btn-danger btn-small" onclick="deleteEvent(${ev.id})">Delete</button>
            </td>
        `;
        list.appendChild(tr);
    });
}

function renderAdminGallery() {
    const list = document.getElementById('admin-gallery-list');
    list.innerHTML = '';
    galleryData.forEach(img => {
        const div = document.createElement('div');
        div.style.position = 'relative';
        div.innerHTML = `
            <img src="${img.src}" style="width:100%; height:100px; object-fit:cover; border-radius:4px;">
            <button class="btn btn-danger btn-small" style="position:absolute; top:5px; right:5px; padding:2px 8px;" onclick="deleteGallery(${img.id})">X</button>
        `;
        list.appendChild(div);
    });
}

function renderAdminBookings() {
    const list = document.getElementById('admin-bookings-list');
    list.innerHTML = '';
    bookingsData.forEach(b => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${b.dateSubmitted}</td>
            <td>${b.eventType}</td>
            <td>${b.name}</td>
            <td>${b.phone}</td>
            <td>${b.date}</td>
            <td>${b.loc}</td>
        `;
        list.appendChild(tr);
    });
}

// Event Management
document.getElementById('admin-event-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('new-event-name').value;
    const img = document.getElementById('new-event-image').value;

    if(!img) return alert("Please provide an image!");

    if (editingEventId) {
        // Edit existing
        const ev = eventsData.find(e => e.id === editingEventId);
        if(ev) {
            ev.name = name;
            ev.img = img;
        }
        editingEventId = null;
        document.getElementById('save-event-btn').textContent = 'Add Event';
        document.getElementById('cancel-edit-btn').style.display = 'none';
        alert('Event updated successfully!');
    } else {
        // Add new
        eventsData.push({ id: Date.now(), name, img });
        alert('Event added successfully!');
    }

    saveEvents();
    renderEvents();
    renderAdminEvents();
    e.target.reset();
    setCustomImageInputs('event-url', 'event-file', 'event-preview', 'new-event-image', '');
});

window.editEvent = function(id) {
    const ev = eventsData.find(e => e.id === id);
    if(ev) {
        editingEventId = id;
        document.getElementById('new-event-name').value = ev.name;
        document.getElementById('save-event-btn').textContent = 'Update Event';
        document.getElementById('cancel-edit-btn').style.display = 'inline-block';
        setCustomImageInputs('event-url', 'event-file', 'event-preview', 'new-event-image', ev.img);
    }
};

document.getElementById('cancel-edit-btn').addEventListener('click', () => {
    editingEventId = null;
    document.getElementById('admin-event-form').reset();
    document.getElementById('save-event-btn').textContent = 'Add Event';
    document.getElementById('cancel-edit-btn').style.display = 'none';
    setCustomImageInputs('event-url', 'event-file', 'event-preview', 'new-event-image', '');
});

window.deleteEvent = function(id) {
    if(confirm('Are you sure you want to delete this event?')) {
        eventsData = eventsData.filter(e => e.id !== id);
        saveEvents();
        renderEvents();
        renderAdminEvents();
    }
};

// Gallery Management
document.getElementById('admin-gallery-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const src = document.getElementById('new-gallery-image').value;
    if(!src) return alert("Please provide an image!");
    galleryData.push({ id: Date.now(), src });
    saveGallery();
    renderGallery();
    renderAdminGallery();
    e.target.reset();
    setCustomImageInputs('gallery-url', 'gallery-file', 'gallery-preview', 'new-gallery-image', '');
});

window.deleteGallery = function(id) {
    if(confirm('Delete this image?')) {
        galleryData = galleryData.filter(g => g.id !== id);
        saveGallery();
        renderGallery();
        renderAdminGallery();
    }
};

// Owner Profile Management
function renderProfile() {
    document.getElementById('display-owner-name').textContent = ownerProfile.name;
    document.getElementById('display-owner-title').textContent = ownerProfile.title;
    document.getElementById('display-owner-img').src = ownerProfile.image;

    // Fill admin inputs
    document.getElementById('edit-owner-name').value = ownerProfile.name;
    document.getElementById('edit-owner-title').value = ownerProfile.title;
    setCustomImageInputs('owner-url', 'owner-file', 'owner-preview', 'edit-owner-image', ownerProfile.image);
}

document.getElementById('admin-owner-form').addEventListener('submit', (e) => {
    e.preventDefault();
    ownerProfile.name = document.getElementById('edit-owner-name').value;
    ownerProfile.title = document.getElementById('edit-owner-title').value;
    ownerProfile.image = document.getElementById('edit-owner-image').value;
    if(!ownerProfile.image) return alert("Please provide an image!");
    saveProfile();
    renderProfile();
    alert('Owner profile updated successfully!');
});


// Utility
document.querySelectorAll('.close-modal').forEach(btn => {
    btn.addEventListener('click', () => {
        btn.closest('.modal').classList.remove('active');
        if(btn.id === 'close-admin') {
            document.getElementById('admin-event-form').reset();
            document.getElementById('save-event-btn').textContent = 'Add Event';
            document.getElementById('cancel-edit-btn').style.display = 'none';
            editingEventId = null;
        }
    });
});

document.querySelector('.menu-toggle').addEventListener('click', () => {
    document.querySelector('.nav-links').classList.toggle('active');
});

function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
}

// Init
renderEvents();
renderGallery();
renderProfile();
