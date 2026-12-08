let catalogueIds = JSON.parse(localStorage.getItem("catalogueIds")) || [];

const artistChoice = document.getElementById("artistChoice");
const songChoice = document.getElementById("songChoice");
const songList = document.getElementById("songList");
const catalogueSection = document.getElementById("catalogueSection");

function showArtists() {
    for (let i = 0; i < artists.length; i++) {
        const option = document.createElement("option");
        option.value = artists[i].name;
        option.textContent = artists[i].name;
        artistChoice.appendChild(option);
    }
}

function showSongs() {
    songChoice.innerHTML = '<option value="">Choose a song</option>';
    const matchingSongs = songs.filter(function(song) {
        return song.artist === artistChoice.value || song.artist.indexOf(artistChoice.value + " &") === 0;
    });
    for (let i = 0; i < matchingSongs.length; i++) {
        const option = document.createElement("option");
        option.value = matchingSongs[i].id;
        option.textContent = matchingSongs[i].title;
        songChoice.appendChild(option);
    }
}

function displaySongs() {
    const catalogue = [];
    for (let i = 0; i < catalogueIds.length; i++) {
        const matchingSongs = songs.filter(function(song) {
            return song.id === catalogueIds[i];
        });
        if (matchingSongs.length > 0) {
            const song = matchingSongs[0];
            catalogue.push({
                id: song.id,
                title: song.title,
                artist: song.artist,
                genre: song.genre,
                year: song.year,
                regionText: song.regions.join(", "),
                pictureFile: artistPictures[song.artist],
                videoId: song.videoId
            });
        }
    }
    catalogueSection.hidden = catalogue.length === 0;
    let template = Handlebars.compile(document.getElementById("songs-template").innerHTML);
    let thecontent = template(catalogue);
    songList.innerHTML = thecontent;

}

function addSong(event) {
    event.preventDefault();
    const selectedId = Number(songChoice.value);
    if (songChoice.value !== "" && !catalogueIds.includes(selectedId)) {
        catalogueIds.push(selectedId);
        localStorage.setItem("catalogueIds", JSON.stringify(catalogueIds));
    }
    document.getElementById("songForm").reset();
    showSongs();
    displaySongs();
}

function deleteSong(id) {
    catalogueIds = catalogueIds.filter(function(songId) {
        return songId !== id;
    });
    localStorage.setItem("catalogueIds", JSON.stringify(catalogueIds));
    displaySongs();
}

artistChoice.addEventListener("change", showSongs);
document.getElementById("songForm").addEventListener("submit", addSong);
showArtists();
displaySongs();
