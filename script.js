const movieInput = document.querySelector("#movieInput");
const searchBtn = document.querySelector("#searchBtn");
const movieContainer  = document.querySelector("#movieContainer");


searchBtn.addEventListener("click",()=>{

    const movie = movieInput.value.trim();

    if(!movie) return;
    searchMovie(movie);

    movieInput.value="";
});

let apikey = "";
function getApiKey() {
    if (!apikey) apikey = (prompt("Enter your own OMDb API key (used for this page session only)") || "").trim();
    return apikey;
}

async function searchMovie(movie){

    if (!getApiKey()) return;
    const url = "https://www.omdbapi.com/?" + new URLSearchParams({ s: movie, apikey });

    movieContainer.innerHTML = `
    <div class ="loader"></div>
    `

    const response = await fetch(url);
    const data = await response.json();

    if(data.Response==="false"){
        movieContainer.innerHTML = "<h2>No movies found</h2>";
        return;
    }

    document.body.classList.add("cinematic");
    displayMovies(data.Search);



}

function posterImage(value, width) {
    const img = document.createElement("img");
    img.width = width;
    img.alt = "Movie poster";
    try {
        const url = new URL(value);
        if (url.protocol === "https:") img.src = url.href;
    } catch { /* unavailable poster */ }
    return img;
}

function displayMovies(movies){
    movieContainer.replaceChildren();
    for (const movie of Array.isArray(movies) ? movies : []) {
        const card = document.createElement("div");
        card.className = "card";
        const title = document.createElement("h3");
        title.textContent = movie.Title;
        const year = document.createElement("p");
        year.textContent = movie.Year;
        card.append(title, year, posterImage(movie.Poster, 100));
        card.addEventListener("click", () => openMovie(movie.imdbID));
        movieContainer.append(card);
    }
}


movieInput.addEventListener("keydown",e=>{
    if(e.key==="Enter"){
        const movie = movieInput.value.trim();
        if(!movie) return;
        searchMovie(movie);
        movieInput.value="";    
    }
});


async function openMovie(id){

    if (typeof id !== "string" || !/^tt\d+$/.test(id) || !getApiKey()) return;
    const url = "https://www.omdbapi.com/?" + new URLSearchParams({ apikey, i: id }); 
    
    const response = await fetch(url);
    const data = await response.json();

    showModal(data);
}


function showModal(movie){
    const modal = document.querySelector("#modal");
    const modalBody = document.querySelector("#modalBody");

    const title = document.createElement("h2");
    title.textContent = movie.Title;
    const image = posterImage(movie.Poster, 100);
    image.style.width = "100%";
    modalBody.replaceChildren(title, image);
    for (const field of ["Year", "Genre", "Actors", "Plot"]) {
        const line = document.createElement("p");
        const label = document.createElement("b");
        label.textContent = field + ": ";
        line.append(label, document.createTextNode(String(movie[field] ?? "")));
        modalBody.append(line);
    }

       modal.classList.remove("hidden");
}

function closeModal(){
    document.querySelector("#modal").classList.add("hidden");
}

document.querySelector("#closeBtn").addEventListener("click",closeModal);



const modal = document.querySelector("#modal");

modal.addEventListener("click",(e)=>{
    if(e.target ===modal){
        modal.classList.add("hidden");
    }
});

