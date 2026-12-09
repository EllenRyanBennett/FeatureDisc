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

const artistPictures = {
    "Niall Horan": "NiallHoran.jpg",
    "Two Door Cinema Club": "TwoDoorCinemaClub.jpg",
    "Blondie": "Blondie.jpg",
    "Florence + The Machine": "Florence+TheMachine.jpg",
    "5 Seconds of Summer": "5SecondsOfSummer.jpg",
    "Hozier": "Hozier.jpg",
    "Lewis Capaldi": "LewisCapaldi.jpg",
    "Gigi Perez": "GigiPerez.jpg",
    "ABBA": "ABBA.jpg",
    "Queen": "Queen.jpg",
    "a-ha": "a-ha.jpg",
    "Harry Styles": "HarryStyles.jpg",
    "Snow Patrol": "SnowPatrol.jpg",
    "The Chainsmokers": "TheChainsmokers.jpg",
    "Florence Road": "FlorenceRoad.jpg",
    "Adult Leisure": "AdultLeisure.jpg"
};

function displaySongs() {
    songList.innerHTML = "";
    catalogueSection.hidden = catalogueIds.length === 0;
    for (let i = 0; i < catalogueIds.length; i++) {
        const matchingSongs = songs.filter(function(song) {
            return song.id === catalogueIds[i];
        });
        if (matchingSongs.length > 0) {
            const song = matchingSongs[0];
            const card = document.createElement("div");
            card.className = "songCard";
            const pictureFile = artistPictures[song.artist];
            if (pictureFile) {
                const picture = document.createElement("img");
                picture.src = "images/" + pictureFile;
                picture.alt = song.artist;
                picture.className = "artistPicture";
                card.appendChild(picture);
            }
            const title = document.createElement("h4");
            title.textContent = song.title;
            card.appendChild(title);
            const details = document.createElement("p");
            details.textContent = "Artist: " + song.artist + " | Genre: " + song.genre + " | Year: " + song.year + " | Region: " + song.regions.join(", ");
            card.appendChild(details);
            const removeButton = document.createElement("button");
            removeButton.textContent = "Delete";
            removeButton.addEventListener("click", function() {
                deleteSong(song.id);
            });
            card.appendChild(removeButton);
            songList.appendChild(card);
        }
    }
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
