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

function displayMovies(movies){
    movieContainer.innerHTML="";

    movies.forEach(movie=>{

        movieContainer.innerHTML+=`
        <div class="card" onclick="openMovie('${movie.imdbID}')">
           <h3>${movie.Title}</h3>

           <p>${movie.Year}</p>
           <img src="${movie.Poster}" width="100">

        </div>   
        
        `;
    });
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

    if (!getApiKey()) return;
    const url = "https://www.omdbapi.com/?" + new URLSearchParams({ apikey, i: id }); 
    
    const response = await fetch(url);
    const data = await response.json();

    showModal(data);
}


function showModal(movie){
    const modal = document.querySelector("#modal");
    const modalBody = document.querySelector("#modalBody");

    modalBody.innerHTML = `
       <h2>${movie.Title}</h2>
       <img src="${movie.Poster}" width="100%">
       <p><b>Year:</b> ${movie.Year}</p>
       <p><b>Genre:</b> ${movie.Genre}</p>
       <p><b>Actors:</b> ${movie.Actors}</p>
       <p><b>Plot:</b> ${movie.Plot}</p>
       `;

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

