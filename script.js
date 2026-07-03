const btn = document.getElementById('theme-toggle');

function updateThemeButton(isDark) {
    if (!btn) return;

    if (isDark) {
        btn.innerHTML = '<span>light-mode</span> ☀️';
    } else {
        btn.innerHTML = '<span>dark-mode</span> 🌙';
    }
}

const savedDark = localStorage.getItem('theme') === 'dark';
if (savedDark) {
    document.body.classList.add('dark-mode');
}
updateThemeButton(savedDark);

btn.addEventListener('click', function () {
    const isDark = document.body.classList.toggle('dark-mode');

    if (isDark) {
        localStorage.setItem('theme', 'dark');
    } else {
        localStorage.setItem('theme', 'light');
    }

    updateThemeButton(isDark);
});

const burgerBtn = document.getElementById('burger-btn');
const navMenu = document.getElementById('nav-menu');

burgerBtn.addEventListener('click', function () {
    navMenu.classList.toggle('hidden');
    navMenu.classList.toggle('flex');
});

let LISTINGS = [];
if (typeof PROPERTY_DATA !== 'undefined' && PROPERTY_DATA.data && PROPERTY_DATA.data.home_search) {
    LISTINGS = PROPERTY_DATA.data.home_search.results || [];
}

function getFavorites() {
    try {
        const favs = localStorage.getItem('favorites');
        if (favs) {
            return JSON.parse(favs);
        } else {
            return [];
        }
    } catch (error) {
        return [];
    }
}

function isFavorite(id) {
    const favorites = getFavorites();
    return favorites.includes(id);
}

function toggleFavorite(id) {
    const favorites = getFavorites();
    const index = favorites.indexOf(id);

    if (index === -1) {
        favorites.push(id);
    } else {
        favorites.splice(index, 1);
    }

    localStorage.setItem('favorites', JSON.stringify(favorites));
    return index === -1;
}

function formatType(type) {
    const words = type.split('_');
    let result = '';

    for (let i = 0; i < words.length; i++) {
        const word = words[i];
        const formattedWord = word.charAt(0).toUpperCase() + word.slice(1);
        result += formattedWord + ' ';
    }

    return result.trim();
}

function formatPrice(property) {
    const price = property.list_price.toLocaleString('en-US');
    if (property.status === 'for_rent') {
        return '$' + price + '/mo';
    } else {
        return '$' + price;
    }
}

function fullAddress(property) {
    const addr = property.location.address;
    return addr.line + ', ' + addr.city + ', ' + addr.state_code + ' ' + addr.postal_code;
}

function createCard(property) {
    const description = property.description;
    const primary_photo = property.primary_photo;

    let statusLabel = 'For Sale';
    if (property.status === 'for_rent') {
        statusLabel = 'For Rent';
    }

    const title = formatType(description.type) + ' in ' + property.location.address.city;
    const favored = isFavorite(property.property_id);

    const card = document.createElement('div');
    card.className = 'bg-white rounded-[24px] shadow-lg w-full overflow-hidden border border-gray-100 cursor-pointer hover:shadow-2xl transition-shadow';

    let heartIconClass = 'fa-regular';
    if (favored) {
        heartIconClass = 'fa-solid text-red-500';
    }

    card.innerHTML = `
        <div class="relative h-[280px]">
            <img src="${primary_photo.href}" alt="${title}" class="w-full h-full object-cover">
            <span class="absolute bottom-[15px] left-[15px] bg-gray-100 text-gray-800 text-xs font-semibold px-3 py-1.5 rounded-full">${statusLabel}</span>
            <div class="absolute top-[15px] right-[15px] flex gap-2.5">
                <button data-action="favorite" title="Add to favorites" class="favorite-btn w-9 h-9 bg-white/90 rounded-full flex items-center justify-center text-gray-700 hover:bg-white transition-colors">
                    <i class="${heartIconClass} fa-heart"></i>
                </button>
                <button data-action="share" title="Share" class="share-btn w-9 h-9 bg-white/90 rounded-full flex items-center justify-center text-gray-700 hover:bg-white transition-colors">
                    <i class="fa-solid fa-share-nodes"></i>
                </button>
            </div>
        </div>
        <div class="p-6">
            <div class="flex justify-between items-center mb-3">
                <span class="text-[28px] font-bold text-[#0046be]">${formatPrice(property)}</span>
            </div>
            <h2 class="text-xl font-semibold text-[#091e42] mb-2.5">${title}</h2>
            <div class="flex items-center gap-1.5 text-[#6b778c] text-sm mb-5">
                <i class="fa-solid fa-location-dot"></i>
                <span>${property.location.address.line}, ${property.location.address.city}, ${property.location.address.state_code}</span>
            </div>
            <div class="flex gap-8 mb-5">
                <div class="flex items-center gap-2.5 text-[#4c5e76]">
                    <i class="fa-solid fa-bed text-lg text-gray-400"></i>
                    <div class="leading-tight">
                        <strong class="text-[#091e42] text-base block">${description.beds}</strong>
                        <p class="text-xs text-gray-400">bedrooms</p>
                    </div>
                </div>
                <div class="flex items-center gap-2.5 text-[#4c5e76]">
                    <i class="fa-solid fa-bath text-lg text-gray-400"></i>
                    <div class="leading-tight">
                        <strong class="text-[#091e42] text-base block">${description.baths}</strong>
                        <p class="text-xs text-gray-400">bathrooms</p>
                    </div>
                </div>
                <div class="flex items-center gap-2.5 text-[#4c5e76]">
                    <i class="fa-solid fa-ruler-combined text-lg text-gray-400"></i>
                    <div class="leading-tight">
                        <strong class="text-[#091e42] text-base block">${description.sqft.toLocaleString('en-US')}</strong>
                        <p class="text-xs text-gray-400">sqft</p>
                    </div>
                </div>
            </div>
            <div class="flex flex-col gap-2.5">
                <button data-action="details" class="details-btn w-full bg-[#0046be] hover:bg-[#003594] text-white font-semibold py-3 rounded-full text-sm transition-colors text-center">
                    View Details
                </button>
                <button data-action="contact" class="contact-btn w-full bg-transparent hover:bg-blue-600 hover:text-white text-[#091e42] font-semibold py-3 rounded-full text-sm border border-gray-300 transition-colors text-center">
                    Contact Agent
                </button>
            </div>
        </div>
    `;

    card.addEventListener('click', function (event) {
        const clickedElement = event.target.closest('[data-action]');
        let action = null;
        if (clickedElement) {
            action = clickedElement.dataset.action;
        }

        if (action === 'favorite') {
            event.stopPropagation();
            const nowFavored = toggleFavorite(property.property_id);
            const icon = card.querySelector('.favorite-btn i');

            if (nowFavored) {
                icon.className = 'fa-solid text-red-500 fa-heart';
            } else {
                icon.className = 'fa-regular fa-heart';
            }
            return;
        }

        if (action === 'share') {
            event.stopPropagation();
            shareProperty(property);
            return;
        }

        if (action === 'contact') {
            event.stopPropagation();
            alert('Contact request sent for "' + formatType(property.description.type) + '" at ' + fullAddress(property) + '.');
            return;
        }

        openModal(property);
    });

    return card;
}

function renderProperties(listings) {
    if (!listings) {
        listings = LISTINGS;
    }

    const container = document.getElementById('property-list');
    if (!container) return;

    container.innerHTML = '';

    if (listings.length === 0) {
        container.innerHTML = '<p class="col-span-full text-center text-gray-500 py-10">No properties found.</p>';
        return;
    }

    for (let i = 0; i < listings.length; i++) {
        container.appendChild(createCard(listings[i]));
    }
}

function shareProperty(property) {
    const title = formatType(property.description.type) + ' in ' + property.location.address.city;
    const text = formatPrice(property) + ' — ' + fullAddress(property);
    const url = location.href.split('#')[0] + '#property-' + property.property_id;

    const shareData = { title: title, text: text, url: url };

    if (navigator.share) {
        navigator.share(shareData).catch(function () { });
    } else if (navigator.clipboard) {
        navigator.clipboard.writeText(shareData.url)
            .then(function () { alert('Link copied to clipboard!'); })
            .catch(function () { alert(shareData.url); });
    } else {
        alert(shareData.url);
    }
}
const modal = document.getElementById('property-modal');
const modalBody = document.getElementById('modal-body');

function openModal(property) {
    const description = property.description;
    let isRent = property.status === 'for_rent';
    const favored = isFavorite(property.property_id);

    let heartIconClass = 'fa-regular';
    if (favored) {
        heartIconClass = 'fa-solid text-red-500';
    }

    modalBody.innerHTML = `
        <div class="relative">
            <img src="${property.primary_photo.href}" alt="property" class="w-full h-64 sm:h-80 object-cover rounded-t-2xl">
            <span class="absolute bottom-4 left-4 bg-white/90 text-gray-800 text-xs font-semibold px-3 py-1.5 rounded-full">
                ${isRent ? 'For Rent' : 'For Sale'}
            </span>
        </div>
        <div class="p-6">
            <div class="flex items-start justify-between gap-4 mb-4">
                <div>
                    <p class="text-3xl font-bold text-[#0046be]">${formatPrice(property)}</p>
                    <h2 class="text-xl font-semibold text-[#091e42] mt-1">
                        ${formatType(description.type)} in ${property.location.address.city}
                    </h2>
                </div>
                <button data-action="modal-favorite" class="modal-favorite-btn shrink-0 w-11 h-11 border border-gray-200 rounded-full flex items-center justify-center hover:bg-gray-50 transition-colors">
                    <i class="${heartIconClass} fa-heart"></i>
                </button>
            </div>
            <div class="flex items-center gap-2 text-[#6b778c] text-sm mb-6">
                <i class="fa-solid fa-location-dot"></i>
                <span>${fullAddress(property)}</span>
            </div>
            <div class="grid grid-cols-3 gap-4 text-center mb-6">
                <div class="bg-gray-50 rounded-xl py-4">
                    <i class="fa-solid fa-bed text-gray-400"></i>
                    <p class="text-lg font-semibold text-[#091e42] mt-1">${description.beds}</p>
                    <p class="text-xs text-gray-400">bedrooms</p>
                </div>
                <div class="bg-gray-50 rounded-xl py-4">
                    <i class="fa-solid fa-bath text-gray-400"></i>
                    <p class="text-lg font-semibold text-[#091e42] mt-1">${description.baths}</p>
                    <p class="text-xs text-gray-400">bathrooms</p>
                </div>
                <div class="bg-gray-50 rounded-xl py-4">
                    <i class="fa-solid fa-ruler-combined text-gray-400"></i>
                    <p class="text-lg font-semibold text-[#091e42] mt-1">${description.sqft.toLocaleString('en-US')}</p>
                    <p class="text-xs text-gray-400">sqft</p>
                </div>
            </div>
        </div>
    `;

    modalBody.querySelector('[data-action="modal-favorite"]').addEventListener('click', function (e) {
        const nowFavored = toggleFavorite(property.property_id);
        if (nowFavored) {
            e.currentTarget.querySelector('i').className = 'fa-solid text-red-500 fa-heart';
        } else {
            e.currentTarget.querySelector('i').className = 'fa-regular fa-heart';
        }
        renderProperties();
    });

    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.style.overflow = '';
    renderProperties();
}

if (modal) {
    modal.addEventListener('click', function (event) {
        if (event.target === modal) closeModal();
    });

    const closeBtn = document.getElementById('modal-close');
    if (closeBtn) {
        closeBtn.addEventListener('click', closeModal);
    }

    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && !modal.classList.contains('hidden')) {
            closeModal();
        }
    });
}

function applyFilters() {
    const searchInputEl = document.getElementById('search-input');
    let keyword = '';
    if (searchInputEl) {
        keyword = searchInputEl.value.trim().toLowerCase();
    }

    const typeEl = document.getElementById('filter-type');
    const type = typeEl ? typeEl.value : '';

    const areaEl = document.getElementById('filter-area');
    const area = areaEl ? areaEl.value : '';

    const priceEl = document.getElementById('filter-price');
    const priceRange = priceEl ? priceEl.value : '';

    let minPrice = null;
    let maxPrice = null;
    if (priceRange) {
        const parts = priceRange.split('-');
        if (parts[0] !== '') minPrice = Number(parts[0]);
        if (parts[1] !== '') maxPrice = Number(parts[1]);
    }

    const filtered = [];
    for (let i = 0; i < LISTINGS.length; i++) {
        const property = LISTINGS[i];
        const description = property.description;
        const address = property.location.address;

        if (keyword) {
            const haystack = (address.line + ' ' + address.city + ' ' + address.state_code + ' ' + address.postal_code + ' ' + description.type).toLowerCase();
            if (!haystack.includes(keyword)) {
                continue;
            }
        }

        if (type && description.type !== type) {
            continue;
        }

        if (area && address.city !== area) {
            continue;
        }

        if (minPrice !== null && property.list_price < minPrice) continue;
        if (maxPrice !== null && property.list_price > maxPrice) continue;

        filtered.push(property);
    }

    renderProperties(filtered);
}

const searchBtn = document.getElementById('search-btn');
if (searchBtn) {
    searchBtn.addEventListener('click', applyFilters);
}

const searchInput = document.getElementById('search-input');
if (searchInput) {
    searchInput.addEventListener('input', applyFilters);
    searchInput.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
            applyFilters();
        }
    });
}

const filterIds = ['filter-type', 'filter-area', 'filter-price'];
for (let i = 0; i < filterIds.length; i++) {
    const element = document.getElementById(filterIds[i]);
    if (element) {
        element.addEventListener('change', applyFilters);
    }
}

renderProperties();