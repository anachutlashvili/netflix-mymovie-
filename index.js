const movies = [
    {
        id: 1,
        title: "Inception",
        category: "movie",
        genre: "Sci-Fi",
        year: 2010,
        rating: 8.8,
        image: "https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg",
        description: "A thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea."
    },
    {
        id: 2,
        title: "Stranger Things",
        category: "tv",
        genre: "Sci-Fi",
        year: 2016,
        rating: 8.7,
        image: "https://image.tmdb.org/t/p/w500/49WJfeN0moxb9IPfGn8AIqMGskD.jpg",
        description: "When a young boy disappears, his mother, a police chief and his friends must confront terrifying supernatural forces."
    },
    {
        id: 3,
        title: "Interstellar",
        category: "movie",
        genre: "Sci-Fi",
        year: 2014,
        rating: 8.7,
        image: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
        description: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival."
    },
    {
        id: 4,
        title: "Breaking Bad",
        category: "tv",
        genre: "Crime",
        year: 2008,
        rating: 9.5,
        image: "https://image.tmdb.org/t/p/w500/ztkUQFLlC19CCMYHW9o1zWhJRNq.jpg",
        description: "A chemistry teacher diagnosed with inoperable lung cancer turns to manufacturing and selling methamphetamine."
    },
    {
        id: 5,
        title: "The Dark Knight",
        category: "movie",
        genre: "Action",
        year: 2008,
        rating: 9.0,
        image: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
        description: "Batman raises the stakes in his war on crime against the criminal mastermind known as the Joker."
    },
    {
        id: 6,
        title: "The Witcher",
        category: "tv",
        genre: "Fantasy",
        year: 2019,
        rating: 8.0,
        image: "https://image.tmdb.org/t/p/w500/7vjaCdMw15FEbXyLQTVa04URsPm.jpg",
        description: "Geralt of Rivia, a solitary monster hunter, struggles to find his place in a world where people often prove more wicked than beasts."
    },
    {
        id: 7,
        title: "Dune: Part Two",
        category: "movie",
        genre: "Sci-Fi",
        year: 2024,
        rating: 8.5,
        image: "https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg",
        description: "Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family."
    },
    {
        id: 8,
        title: "Money Heist",
        category: "tv",
        genre: "Crime",
        year: 2017,
        rating: 8.2,
        image: "https://image.tmdb.org/t/p/w500/reEMJA1uzscCbkpeRJeTT2bjqUp.jpg",
        description: "An unusual group of robbers attempt to carry out the most perfect robbery in Spanish history—stealing 2.4 billion euros."
    },
    {
        id: 9,
        title: "Oppenheimer",
        category: "movie",
        genre: "Drama",
        year: 2023,
        rating: 8.3,
        image: "https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg",
        description: "The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb."
    },
    {
        id: 10,
        title: "Peaky Blinders",
        category: "tv",
        genre: "Crime",
        year: 2013,
        rating: 8.8,
        image: "https://image.tmdb.org/t/p/w500/vUUqzWa2LnHIVqkaKVlVGkVcZIW.jpg",
        description: "A gangster family epic set in 1900s England, centering on a gang who sew razor blades in the peaks of their caps."
    },
    {
        id: 11,
        title: "Fight Club",
        category: "movie",
        genre: "Drama",
        year: 1999,
        rating: 8.8,
        image: "https://image.tmdb.org/t/p/w500/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg",
        description: "An insomniac office worker and a devil-may-care soap maker form an underground fight club that evolves into much more."
    },
    {
        id: 12,
        title: "The Last of Us",
        category: "tv",
        genre: "Drama",
        year: 2023,
        rating: 8.7,
        image: "https://image.tmdb.org/t/p/w500/uKvVjHNqB5VmOrdxqAt2F7J78ED.jpg",
        description: "After a global pandemic destroys civilization, a hardened survivor takes charge of a 14-year-old girl who may be humanity's last hope."
    },
    {
        id: 13,
        title: "Pulp Fiction",
        category: "movie",
        genre: "Crime",
        year: 1994,
        rating: 8.9,
        image: "https://image.tmdb.org/t/p/w500/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg",
        description: "The lives of two mob hitmen, a boxer, a gangster and his wife, and a pair of diner bandits intertwine in four tales of violence and redemption."
    },
    {
        id: 14,
        title: "Wednesday",
        category: "tv",
        genre: "Fantasy",
        year: 2022,
        rating: 8.1,
        image: "https://image.tmdb.org/t/p/w500/9PFonBhy4cQy7Jz20NpMygczOkv.jpg",
        description: "Follows Wednesday Addams' years as a student, when she attempts to master her emerging psychic ability and solve a local mystery."
    },
    {
        id: 15,
        title: "The Matrix",
        category: "movie",
        genre: "Sci-Fi",
        year: 1999,
        rating: 8.7,
        image: "https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg",
        description: "When a beautiful stranger leads computer hacker Neo to a forbidding underworld, he discovers the shocking truth about his reality."
    },
    {
        id: 16,
        title: "Dark",
        category: "tv",
        genre: "Sci-Fi",
        year: 2017,
        rating: 8.7,
        image: "https://image.tmdb.org/t/p/w500/apbrbWs8M9lyOpJYU5WXrpFbk1Z.jpg",
        description: "A family saga with a supernatural twist, set in a German town where the disappearance of two young children exposes the relationships among four families."
    },
    {
        id: 17,
        title: "Joker",
        category: "movie",
        genre: "Drama",
        year: 2019,
        rating: 8.4,
        image: "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg",
        description: "In Gotham City, mentally troubled comedian Arthur Fleck is disregarded and mistreated by society, leading him down a downward spiral."
    },
    {
        id: 18,
        title: "Squid Game",
        category: "tv",
        genre: "Action",
        year: 2021,
        rating: 8.0,
        image: "https://image.tmdb.org/t/p/w500/dDlEmu3EZ0Pgg93K2SVNLCjCSvE.jpg",
        description: "Hundreds of cash-strapped players accept a strange invitation to compete in children's games for a tempting prize with deadly stakes."
    },
    {
        id: 19,
        title: "Avatar: The Way of Water",
        category: "movie",
        genre: "Fantasy",
        year: 2022,
        rating: 7.6,
        image: "https://image.tmdb.org/t/p/w500/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg",
        description: "Jake Sully lives with his newfound family formed on the extrasolar moon Pandora until an old threat returns to finish what was previously started."
    },
    {
        id: 20,
        title: "The Shawshank Redemption",
        category: "movie",
        genre: "Drama",
        year: 1994,
        rating: 9.3,
        image: "https://image.tmdb.org/t/p/w500/9cqNxx0GxF0bflZmeSMuL5tnGzr.jpg",
        description: "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency."
    }
];

const movieContainer = document.getElementById("movieContainer");
const searchInput = document.getElementById("search");
const navLinks = document.querySelectorAll(".navbar a");
const sectionTitle = document.querySelector(".popular h2");
const header = document.querySelector("header");
const logo = document.querySelector(".logo");
const genreFilter = document.getElementById("genreFilter");
const sortSelect = document.getElementById("sortSelect");

const modal = document.getElementById("movieModal");
const closeModalBtn = document.getElementById("closeModal");
const modalPoster = document.getElementById("modalPoster");
const modalTitle = document.getElementById("modalTitle");
const modalCategory = document.getElementById("modalCategory");
const modalRating = document.getElementById("modalRating");
const modalYear = document.getElementById("modalYear");
const modalDescription = document.getElementById("modalDescription");
const modalPlayBtn = document.getElementById("modalPlayBtn");
const modalListBtn = document.getElementById("modalListBtn");
const trailerBox = document.getElementById("trailerBox");

let myList = JSON.parse(localStorage.getItem("myMoviesList")) || [];
let selectedMovieId = null;
let currentFilter = "home";

// 1. ბარათების რენდერი
function renderMovies(list) {
    if (!movieContainer) return;
    movieContainer.innerHTML = "";

    if (list.length === 0) {
        movieContainer.innerHTML = `<p style="color: #8c8c8c; grid-column: 1 / -1;">ფილმი ან სერიალი ვერ მოიძებნა.</p>`;
        return;
    }

    list.forEach(movie => {
        const isAdded = myList.includes(movie.id);

        const card = document.createElement("div");
        card.className = "movie-card";
        card.dataset.id = movie.id;

        card.innerHTML = `
            <div class="poster-wrapper">
                <img src="${movie.image}" alt="${movie.title}">
                <span class="rating">★ ${movie.rating}</span>
            </div>
            <div class="movie-info">
                <h3>${movie.title}</h3>
                <div class="movie-meta">
                    <span>${movie.year} • ${movie.genre}</span>
                    <button type="button" class="list-btn ${isAdded ? "added" : ""}">
                        ${isAdded ? "✓ Added" : "+ My List"}
                    </button>
                </div>
            </div>
        `;

        movieContainer.appendChild(card);
    });
}

// 2. My List-ში დამატება / წაშლა
function toggleMyList(id) {
    if (myList.includes(id)) {
        myList = myList.filter(itemId => itemId !== id);
    } else {
        myList.push(id);
    }

    localStorage.setItem("myMoviesList", JSON.stringify(myList));
    applyCurrentView();
    updateModalListButton();
}

// 3. კომბინირებული ფილტრაცია (ნავიგაცია + ძიება + ჟანრი + სორტირება)
function applyCurrentView() {
    let result = [...movies];

    // ნავიგაციის ფილტრი
    if (currentFilter === "movies") {
        result = result.filter(m => m.category === "movie");
        if (sectionTitle) sectionTitle.textContent = "Movies";
    } else if (currentFilter === "tvseries") {
        result = result.filter(m => m.category === "tv");
        if (sectionTitle) sectionTitle.textContent = "TV Series";
    } else if (currentFilter === "mylist") {
        result = result.filter(m => myList.includes(m.id));
        if (sectionTitle) sectionTitle.textContent = "My List";
    } else {
        if (sectionTitle) sectionTitle.textContent = "Popular Movies & Series";
    }

    // ჟანრის ფილტრი
    const selectedGenre = genreFilter ? genreFilter.value : "all";
    if (selectedGenre !== "all") {
        result = result.filter(m => m.genre === selectedGenre);
    }

    // ძიების ფილტრი
    const query = searchInput ? searchInput.value.toLowerCase().trim() : "";
    if (query) {
        result = result.filter(m => m.title.toLowerCase().includes(query));
        if (sectionTitle) {
            sectionTitle.textContent = `Search results for "${searchInput.value.trim()}"`;
        }
    }

    // სორტირება
    const sortBy = sortSelect ? sortSelect.value : "default";
    if (sortBy === "rating") {
        result.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === "newest") {
        result.sort((a, b) => b.year - a.year);
    } else if (sortBy === "oldest") {
        result.sort((a, b) => a.year - b.year);
    }

    renderMovies(result);
}

// ნავიგაციის ბმულები
navLinks.forEach(link => {
    link.addEventListener("click", (e) => {
        e.preventDefault();

        navLinks.forEach(l => l.classList.remove("active"));
        link.classList.add("active");

        if (searchInput) searchInput.value = "";
        currentFilter = link.getAttribute("href").toLowerCase();
        applyCurrentView();

        const targetSection = document.getElementById("movies");
        if (targetSection) {
            targetSection.scrollIntoView({ behavior: "smooth" });
        }
    });
});

//  კლიკი
if (logo) {
    logo.addEventListener("click", () => {
        currentFilter = "home";
        if (searchInput) searchInput.value = "";
        if (genreFilter) genreFilter.value = "all";
        if (sortSelect) sortSelect.value = "default";

        navLinks.forEach(l => l.classList.remove("active"));
        const homeLink = document.querySelector('.navbar a[href="home"]');
        if (homeLink) homeLink.classList.add("active");

        applyCurrentView();
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}

if (searchInput) searchInput.addEventListener("input", applyCurrentView);
if (genreFilter) genreFilter.addEventListener("change", applyCurrentView);
if (sortSelect) sortSelect.addEventListener("change", applyCurrentView);

// ფონი
window.addEventListener("scroll", () => {
    if (!header) return;
    header.style.backgroundColor = window.scrollY > 50 ? "#141414" : "transparent";
});

// ბარათზე კლიკი
if (movieContainer) {
    movieContainer.addEventListener("click", (e) => {
        const card = e.target.closest(".movie-card");
        if (!card) return;

        const movieId = Number(card.dataset.id);
        const movie = movies.find(m => m.id === movieId);
        if (!movie) return;

        if (e.target.closest(".list-btn")) {
            toggleMyList(movieId);
            return;
        }

        openMovieModal(movie);
    });
}

// მოდალის ლოგიკა
function openMovieModal(movie) {
    if (!modal) return;

    selectedMovieId = movie.id;
    if (modalPoster) {
        modalPoster.src = movie.image;
        modalPoster.alt = movie.title;
    }
    if (modalTitle) modalTitle.textContent = movie.title;
    if (modalCategory) {
        modalCategory.textContent = `${movie.category === "tv" ? "TV Series" : "Movie"} • ${movie.genre}`;
    }
    if (modalRating) modalRating.textContent = `★ ${movie.rating}`;
    if (modalYear) modalYear.textContent = movie.year;
    if (modalDescription) {
        modalDescription.textContent = movie.description || "აღწერა ჯერ დამატებული არ არის.";
    }

    if (trailerBox) trailerBox.classList.add("hidden");
    updateModalListButton();

    modal.classList.add("show");
    modal.setAttribute("aria-hidden", "false");
}

function updateModalListButton() {
    if (!modalListBtn || selectedMovieId === null) return;
    const isAdded = myList.includes(selectedMovieId);
    modalListBtn.textContent = isAdded ? "✓ Added to My List" : "+ My List";
    modalListBtn.classList.toggle("added", isAdded);
}

if (modalListBtn) {
    modalListBtn.addEventListener("click", () => {
        if (selectedMovieId === null) return;
        toggleMyList(selectedMovieId);
    });
}

if (modalPlayBtn) {
    modalPlayBtn.addEventListener("click", () => {
        if (trailerBox) trailerBox.classList.toggle("hidden");
    });
}

function closeMovieModal() {
    if (!modal) return;
    modal.classList.remove("show");
    modal.setAttribute("aria-hidden", "true");
    selectedMovieId = null;
}

if (closeModalBtn) closeModalBtn.addEventListener("click", closeMovieModal);

if (modal) {
    modal.addEventListener("click", (e) => {
        if (e.target === modal) closeMovieModal();
    });
}

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && modal.classList.contains("show")) {
        closeMovieModal();
    }
});


applyCurrentView();
