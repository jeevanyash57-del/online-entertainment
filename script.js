const data = {
    trending: [
        ["Stranger Things","Web Series","??"],
        ["Interstellar","Movie","??"],
        ["Minecraft","Game","??"],
        ["The Weeknd","Music","??"],
        ["Spider-Man","Movie","???"]
    ],

    movies: [
        ["Interstellar","Sci-Fi","??"],
        ["Inception","Sci-Fi","??"],
        ["Spider-Man","Action","???"],
        ["Avengers","Superhero","??"],
        ["Dune","Sci-Fi","???"]
    ],

    music: [
        ["The Weeknd","Artist","??"],
        ["Spotify Hits","Playlist","??"],
        ["Lo-Fi Beats","Playlist","??"],
        ["Pop Classics","Playlist","??"],
        ["Rock Legends","Collection","??"]
    ],

    games: [
        ["Minecraft","Sandbox","??"],
        ["GTA V","Action","??"],
        ["Valorant","FPS","??"],
        ["FIFA","Sports","?"],
        ["Fortnite","Battle Royale","??"]
    ],

    series: [
        ["Stranger Things","Sci-Fi","??"],
        ["Wednesday","Mystery","??"],
        ["The Boys","Action","??"],
        ["Dark","Mystery","?"],
        ["Money Heist","Crime","??"]
    ]
};

function createCards(items) {
    return items.map(item => `
        <div class="card" onclick="openItem('${item[0]}','${item[1]}')">
            <div class="poster">${item[2]}</div>
            <div class="info">
                <h3>${item[0]}</h3>
                <p>Explore ${item[1]}</p>
                <span class="badge">${item[1]}</span>
            </div>
        </div>
    `).join("");
}

document.getElementById("trendingCards").innerHTML =
    createCards(data.trending);

document.getElementById("movieCards").innerHTML =
    createCards(data.movies);

document.getElementById("musicCards").innerHTML =
    createCards(data.music);

document.getElementById("gameCards").innerHTML =
    createCards(data.games);

document.getElementById("seriesCards").innerHTML =
    createCards(data.series);

function toggleSearch() {
    const box = document.getElementById("searchBox");

    if (box.style.display === "none") {
        box.style.display = "block";
        document.getElementById("searchInput").focus();
    } else {
        box.style.display = "none";
    }
}

function searchContent() {
    const query =
        document.getElementById("searchInput").value.toLowerCase();

    document.querySelectorAll(".card").forEach(card => {
        card.style.display =
            card.innerText.toLowerCase().includes(query)
            ? "block"
            : "none";
    });
}

function openItem(title,type) {
    document.getElementById("modalContent").innerHTML = `
        <small class="tag">ENTERTAINX</small>
        <h2 style="font-size:34px;margin:15px 0">${title}</h2>

        <p style="color:#aaa;line-height:1.8">
            <strong>${title}</strong> is featured in
            the ${type} section of EntertainX.
            Explore more entertainment content
            through our platform.
        </p>

        <button class="primary"
                style="margin-top:25px"
                onclick="closeModal()">
            Continue Exploring
        </button>
    `;

    document.getElementById("modal").style.display = "flex";
}

function showAbout() {
    document.getElementById("modalContent").innerHTML = `
        <small class="tag">ABOUT THE PROJECT</small>

        <h2 style="font-size:34px;margin:15px 0">
            EntertainX
        </h2>

        <p style="color:#aaa;line-height:1.8">
            EntertainX is an Online Entertainment platform
            created as a mini project using HTML, CSS and
            JavaScript.
        </p>
    `;

    document.getElementById("modal").style.display = "flex";
}

function showFavorites() {
    document.getElementById("modalContent").innerHTML = `
        <small class="tag">FAVORITES</small>

        <h2 style="margin:15px 0">
            ?? Your Favorites
        </h2>

        <p style="color:#aaa;line-height:1.8">
            Your favorite entertainment content
            will appear here.
        </p>
    `;

    document.getElementById("modal").style.display = "flex";
}

function closeModal() {
    document.getElementById("modal").style.display = "none";
}

window.onclick = function(event) {
    if (event.target === document.getElementById("modal")) {
        closeModal();
    }
};
