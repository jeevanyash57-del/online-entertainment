/* =========================================================
   NOVEXA X
   Interactive Content + Search
========================================================= */


/* ================= ENTERTAINMENT DATA ================= */

const entertainmentData = [

    /* MOVIES */

    {
        title: "Interstellar",
        category: "Movie",
        description: "Explore Movie",
        rating: "9.0",
        image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=900&q=85"
    },

    {
        title: "Inception",
        category: "Movie",
        description: "Explore Movie",
        rating: "8.8",
        image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=900&q=85"
    },

    {
        title: "Spider-Man",
        category: "Movie",
        description: "Explore Movie",
        rating: "8.2",
        image: "https://images.unsplash.com/photo-1635805737707-575885ab0820?auto=format&fit=crop&w=900&q=85"
    },

    {
        title: "Avengers: Endgame",
        category: "Movie",
        description: "Explore Movie",
        rating: "8.4",
        image: "https://images.unsplash.com/photo-1636572481914-a07f6e9e2b1f?auto=format&fit=crop&w=900&q=85"
    },

    {
        title: "Dune",
        category: "Movie",
        description: "Explore Movie",
        rating: "8.0",
        image: "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=900&q=85"
    },


    /* WEB SERIES */

    {
        title: "Stranger Things",
        category: "Web Series",
        description: "Explore Web Series",
        rating: "8.7",
        image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=900&q=85"
    },

    {
        title: "Wednesday",
        category: "Web Series",
        description: "Explore Web Series",
        rating: "8.0",
        image: "https://images.unsplash.com/photo-1516339901601-2e1b62dc0c45?auto=format&fit=crop&w=900&q=85"
    },

    {
        title: "The Boys",
        category: "Web Series",
        description: "Explore Web Series",
        rating: "8.6",
        image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=900&q=85"
    },

    {
        title: "Dark",
        category: "Web Series",
        description: "Explore Web Series",
        rating: "8.7",
        image: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=900&q=85"
    },

    {
        title: "Money Heist",
        category: "Web Series",
        description: "Explore Web Series",
        rating: "8.2",
        image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=900&q=85"
    },


    /* MUSIC */

    {
        title: "The Weeknd",
        category: "Music",
        description: "Explore Music",
        rating: "8.9",
        image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=900&q=85"
    },

    {
        title: "Lo-Fi Beats",
        category: "Music",
        description: "Explore Music",
        rating: "8.1",
        image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=900&q=85"
    },

    {
        title: "Pop Classics",
        category: "Music",
        description: "Explore Music",
        rating: "8.3",
        image: "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?auto=format&fit=crop&w=900&q=85"
    },

    {
        title: "Rock Legends",
        category: "Music",
        description: "Explore Music",
        rating: "8.4",
        image: "https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=900&q=85"
    },

    {
        title: "Spotify Hits",
        category: "Music",
        description: "Explore Music",
        rating: "8.6",
        image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=900&q=85"
    },


    /* GAMES */

    {
        title: "Minecraft",
        category: "Game",
        description: "Explore Game",
        rating: "9.1",
        image: "https://images.unsplash.com/photo-1607513746994-51f730a44832?auto=format&fit=crop&w=900&q=85"
    },

    {
        title: "GTA V",
        category: "Game",
        description: "Explore Game",
        rating: "8.9",
        image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=900&q=85"
    },

    {
        title: "Valorant",
        category: "Game",
        description: "Explore Game",
        rating: "8.5",
        image: "https://images.unsplash.com/photo-1542751110-97427bbecf20?auto=format&fit=crop&w=900&q=85"
    },

    {
        title: "FIFA",
        category: "Game",
        description: "Explore Game",
        rating: "8.0",
        image: "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=900&q=85"
    },

    {
        title: "Fortnite",
        category: "Game",
        description: "Explore Game",
        rating: "8.4",
        image: "https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&w=900&q=85"
    }

];


/* ================= CARD CREATION ================= */

function createCard(item) {

    return `
        <article class="card">

            <div class="card-image">

                <img
                    src="${item.image}"
                    alt="${item.title}"
                    loading="lazy"
                    onerror="this.style.display='none';"
                >

                <div class="card-overlay"></div>

                <div class="rating">
                    ★ ${item.rating}
                </div>

            </div>

            <div class="card-content">

                <div class="card-title">
                    ${item.title}
                </div>

                <div class="card-description">
                    ${item.description}
                </div>

                <span class="category-tag">
                    ${item.category}
                </span>

            </div>

        </article>
    `;
}


/* ================= RENDER CATEGORY ================= */

function renderCategory(category, elementId) {

    const container = document.getElementById(elementId);

    if (!container) return;

    const filtered = entertainmentData.filter(
        item => item.category === category
    );

    container.innerHTML = filtered
        .map(item => createCard(item))
        .join("");
}


/* ================= TRENDING ================= */

function renderTrending() {

    const container = document.getElementById("trendingGrid");

    if (!container) return;

    const trending = [
        entertainmentData.find(item => item.title === "Stranger Things"),
        entertainmentData.find(item => item.title === "Interstellar"),
        entertainmentData.find(item => item.title === "Minecraft"),
        entertainmentData.find(item => item.title === "The Weeknd"),
        entertainmentData.find(item => item.title === "Spider-Man")
    ];

    container.innerHTML = trending
        .filter(Boolean)
        .map(item => createCard(item))
        .join("");
}


/* ================= INITIALIZE ================= */

document.addEventListener("DOMContentLoaded", () => {

    renderTrending();

    renderCategory("Movie", "moviesGrid");

    renderCategory("Music", "musicGrid");

    renderCategory("Game", "gamesGrid");

    renderCategory("Web Series", "seriesGrid");

    setupSearch();

});


/* ================= SEARCH ================= */

function setupSearch() {

    const searchBtn = document.getElementById("searchBtn");

    const closeSearch = document.getElementById("closeSearch");

    const searchOverlay = document.getElementById("searchOverlay");

    const searchInput = document.getElementById("searchInput");

    const searchResults = document.getElementById("searchResults");


    /* OPEN SEARCH */

    searchBtn.addEventListener("click", () => {

        searchOverlay.classList.add("active");

        setTimeout(() => {
            searchInput.focus();
        }, 100);

    });


    /* CLOSE SEARCH */

    closeSearch.addEventListener("click", () => {

        searchOverlay.classList.remove("active");

        searchInput.value = "";

        searchResults.innerHTML = "";

    });


    /* ESCAPE KEY */

    document.addEventListener("keydown", (event) => {

        if (event.key === "Escape") {

            searchOverlay.classList.remove("active");

        }

    });


    /* SEARCH INPUT */

    searchInput.addEventListener("input", () => {

        const query = searchInput.value
            .trim()
            .toLowerCase();


        if (query === "") {

            searchResults.innerHTML = "";

            return;

        }


        const results = entertainmentData.filter(item => {

            return (
                item.title.toLowerCase().includes(query) ||
                item.category.toLowerCase().includes(query)
            );

        });


        if (results.length === 0) {

            searchResults.innerHTML = `
                <div class="no-results">
                    No entertainment found for "<strong>${query}</strong>"
                </div>
            `;

            return;

        }


        searchResults.innerHTML = results
            .map(item => {

                return `
                    <div class="search-result">

                        <div class="result-title">
                            ${item.title}
                        </div>

                        <div class="result-category">
                            ${item.category}
                        </div>

                    </div>
                `;

            })
            .join("");

    });

}


/* ================= NAVIGATION ACTIVE EFFECT ================= */

const sections = document.querySelectorAll("section");

const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {

            currentSection = section.getAttribute("id");

        }

    });


    navLinks.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") === `#${currentSection}`
        ) {

            link.classList.add("active");

        }

    });

});