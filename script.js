const form = document.querySelector("#movieForm");

const titleInput = document.querySelector("#title");
const yearInput = document.querySelector('#year');
const genreInput = document.querySelector('#genre');

const movieList = document.querySelector("#movieList");

const emptyMessage = document.querySelector("#emptyMessage");

let movies = []

form.addEventListener("submit", function(event){
    event.preventDefault();

    const title = titleInput.value;
    const year = Number(yearInput.value);
    const genre = genreInput.value;

    const movie = {
        title: title,
        year: year,
        genre: genre,
        watched: false
    }
    movies.push(movie);

    renderMovies();

    form.reset();
});


function renderMovies(){
    movieList.innerHTML = "";

    movies.forEach(function(movie, index) {
        const card = document.createElement("div");

        card.classList.add("movie-card");

        const title = document.createElement("h3");
        title.textContent = movie.title;

        const info = document.createElement("p");
        info.textContent = `${movie.year} - ${movie.genre}`;

        const deletebtn = document.createElement("button");

        const watched = document.createElement("button")

        watched.textContent = movie.watched ? "Не просмотрен": "Просмотрен";

        watched.addEventListener("click", function(){
            movie.watched = !movie.watched;

            renderMovies();
        })

        deletebtn.textContent = "X";

        card.append(title, info, deletebtn, watched);

        deletebtn.addEventListener("click",function(){
            movies.splice(index, 1);
            renderMovies();
        })

        movieList.append(card);

        emptyMessage.hidden = movies.length > 0;
    })
}