// Avtomobillar ma'lumotlar bazasi
const cars = [
    {
        id: 1,
        name: "Chevrolet Malibu 2 Turbo",
        category: "sedan",
        categoryName: "Sedan",
        year: 2024,
        fuel: "Benzin",
        transmission: "Avtomat",
        price: "$32 500",
        image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=800&q=80",
        engine: "2.0L Turbo (253 ot kuchi)",
        color: "Qora marvarid"
    },
    {
        id: 2,
        name: "BYD Song Plus Champion",
        category: "electric",
        categoryName: "Elektromobil",
        year: 2025,
        fuel: "Elektr",
        transmission: "Avtomat",
        price: "$29 800",
        image: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=800&q=80",
        engine: "505 km zaxira masofasi",
        color: "Oq"
    },
    {
        id: 3,
        name: "Kia Sportage X-Line",
        category: "suv",
        categoryName: "Krossover",
        year: 2024,
        fuel: "Benzin",
        transmission: "Avtomat",
        price: "$36 000",
        image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=800&q=80",
        engine: "2.5L GDI (190 ot kuchi)",
        color: "Kulrang"
    },
    {
        id: 4,
        name: "Hyundai Elantra N-Line",
        category: "sedan",
        categoryName: "Sedan",
        year: 2024,
        fuel: "Benzin",
        transmission: "Avtomat",
        price: "$26 400",
        image: "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&w=800&q=80",
        engine: "1.6L Turbo (201 ot kuchi)",
        color: "Ko‘k"
    },
    {
        id: 5,
        name: "Tesla Model Y Long Range",
        category: "electric",
        categoryName: "Elektromobil",
        year: 2025,
        fuel: "Elektr",
        transmission: "Avtomat",
        price: "$44 000",
        image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=800&q=80",
        engine: "533 km zaxira masofasi, AWD",
        color: "Qizil"
    },
    {
        id: 6,
        name: "Toyota Land Cruiser Prado",
        category: "suv",
        categoryName: "Krossover",
        year: 2025,
        fuel: "Benzin",
        transmission: "Avtomat",
        price: "$68 000",
        image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=800&q=80",
        engine: "2.4L Turbo Hybrid",
        color: "Qora"
    }
];

const carGrid = document.getElementById("carGrid");
const searchInput = document.getElementById("searchInput");
const filterBtns = document.querySelectorAll(".filter-btn");
const noResult = document.getElementById("noResult");

// Avtomobil Modal elementlari
const modal = document.getElementById("carModal");
const closeModal = document.getElementById("closeModal");
const modalImg = document.getElementById("modalImg");
const modalTitle = document.getElementById("modalTitle");
const modalPrice = document.getElementById("modalPrice");
const modalSpecs = document.getElementById("modalSpecs");
const orderForm = document.getElementById("orderForm");

// Login Modal elementlari
const loginModal = document.getElementById("loginModal");
const openLoginBtn = document.getElementById("openLoginBtn");
const closeLoginModal = document.getElementById("closeLoginModal");
const loginForm = document.getElementById("loginForm");
const loginError = document.getElementById("loginError");
const userGreeting = document.getElementById("userGreeting");

let currentCategory = "all";
let searchQuery = "";

// Kartochkalarni ekranga chiqarish
function renderCars() {
    carGrid.innerHTML = "";

    const filteredCars = cars.filter(car => {
        const matchesCategory = currentCategory === "all" || car.category === currentCategory;
        const matchesSearch = car.name.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    if (filteredCars.length === 0) {
        noResult.style.display = "block";
        return;
    } else {
        noResult.style.display = "none";
    }

    filteredCars.forEach(car => {
        const card = document.createElement("div");
        card.className = "car-card";
        card.innerHTML = `
            <button class="fav-btn" title="Sevimlilarga qo'shish">&#10084;</button>
            <img src="${car.image}" alt="${car.name}">
            <div class="car-info">
                <div>
                    <span class="car-category">${car.categoryName} &bull; ${car.year}</span>
                    <h3 class="car-title">${car.name}</h3>
                    <p class="car-details">${car.fuel} | ${car.transmission}</p>
                </div>
                <div class="car-footer">
                    <span class="car-price">${car.price}</span>
                    <button class="btn-details" onclick="openModal(${car.id})">Batafsil</button>
                </div>
            </div>
        `;

        const favBtn = card.querySelector(".fav-btn");
        favBtn.addEventListener("click", () => {
            favBtn.classList.toggle("liked");
        });

        carGrid.appendChild(card);
    });
}

// Toifalar bo'yicha filtrlash
filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        filterBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        currentCategory = btn.getAttribute("data-category");
        renderCars();
    });
});

// Jonli qidiruv
searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderCars();
});

// Avtomobil modalini ochish va yopish
function openModal(id) {
    const car = cars.find(item => item.id === id);
    if (!car) return;

    modalImg.src = car.image;
    modalTitle.textContent = car.name;
    modalPrice.textContent = car.price;
    modalSpecs.innerHTML = `
        <li><strong>Ishlab chiqarilgan yili:</strong> ${car.year}</li>
        <li><strong>Dvigatel / Quvvat:</strong> ${car.engine}</li>
        <li><strong>Yoqilg‘i turi:</strong> ${car.fuel}</li>
        <li><strong>Uzatmalar qutisi:</strong> ${car.transmission}</li>
        <li><strong>Rangi:</strong> ${car.color}</li>
    `;
    modal.style.display = "flex";
}

closeModal.addEventListener("click", () => {
    modal.style.display = "none";
});

// Kirish (Login) oynasini boshqarish
openLoginBtn.addEventListener("click", () => {
    loginError.style.display = "none";
    loginModal.style.display = "flex";
});

closeLoginModal.addEventListener("click", () => {
    loginModal.style.display = "none";
});

loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const loginVal = document.getElementById("loginInput").value.trim();
    const passVal = document.getElementById("passwordInput").value.trim();

    if (passVal.length < 4) {
        loginError.textContent = "Parol kamida 4 ta belgidan iborat bo‘lishi kerak!";
        loginError.style.display = "block";
        return;
    }

    // Muvaffaqiyatli kirish
    loginModal.style.display = "none";
    openLoginBtn.style.display = "none";
    userGreeting.textContent = `Xush kelibsiz, ${loginVal}!`;
    userGreeting.style.display = "inline-block";
    loginForm.reset();
});

// Oynadan tashqariga bosilganda modallarni yopish
window.addEventListener("click", (e) => {
    if (e.target === modal) modal.style.display = "none";
    if (e.target === loginModal) loginModal.style.display = "none";
});

// Ariza yuborish
orderForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("userName").value;
    alert(`Rahmat, ${name}! Arizangiz qabul qilindi. Tez orada operatorimiz bog‘lanadi.`);
    orderForm.reset();
    modal.style.display = "none";
});

renderCars();