let container = document.getElementById("movieContainer");
let searchInput = document.getElementById("searchInput");



const API_KEY = "3674071eff2af828def6484222d860ff"; 
const POPULAR_URL = `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}`;
 

async function getPopularMovies() {
  try {
    const res = await fetch(POPULAR_URL);
    const data = await res.json();
    displayMovies(data.results.slice(0, 20));
  } catch (error) {
    console.log("Error:", error);
    alert("Failed to fetch popular movies!");
  }
}

getPopularMovies(); 


// Display Movies //
function displayMovies(movies) {
 
  container.innerHTML = "";

  for (let i = 0; i < movies.length; i++) {
    let movie = movies[i];

    let card = `
      <div class="col-md-3">
        <div class="movie-card">
          <img 
            src="https://image.tmdb.org/t/p/w500${movie.poster_path}" 
            class="movie-img">
          <div class="movie-info">
            <h3>${movie.title}</h3>
            <p>${movie.overview?.slice(0, 90) || "No overview"}...</p>
            <p>⭐ ${movie.vote_average}</p>
            <p>📅 ${movie.release_date}</p>
          </div>
        </div>
      </div>
    `;

    container.innerHTML += card;
  }
}

//  Sidebar //
function openSidebar() {
    document.getElementById("sideMenu").classList.add("show");
}

function closeSidebar() {
    document.getElementById("sideMenu").classList.remove("show");
}

//  Search Function //


searchInput.addEventListener("keyup", async function () {
  let text = searchInput.value.trim();

  if (text === "") {
    await getPopularMovies(); 
    return;
  }

  const SEARCH_URL = 
    `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${text}`;

  try {
    const res = await fetch(SEARCH_URL);
    const data = await res.json();
    displayMovies(data.results);
  } catch (error) {
    console.log("Error:", error);
    alert("Failed to search movies!");
  }
});
