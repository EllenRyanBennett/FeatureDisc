function shuffleSong() {
    const randomIndex = Math.floor(Math.random() * songs.length);
    const song = songs[randomIndex];
    document.getElementById("surpriseTitle").textContent = song.title;
    document.getElementById("surpriseArtist").textContent = song.artist;
    const picture = document.getElementById("surprisePicture");
    picture.src = "images/" + artistPictures[song.artist];
    picture.alt = song.artist;
    document.getElementById("surpriseResult").hidden = false;
    const player = document.getElementById("surpriseVideo");
    player.innerHTML = "";
    player.hidden = true;
    const button = document.getElementById("surpriseListen");
    button.textContent = "Listen to Song";
    button.onclick = function() {
        toggleVideo("surpriseVideo", button, song.videoId, "Listen to Song");
    };
    document.getElementById("surpriseLink").href = "https://www.youtube.com/watch?v=" + song.videoId;
    const icon = document.getElementById("shuffleIcon");
    icon.classList.remove("shuffleAnimation");
    void icon.offsetWidth;
    icon.classList.add("shuffleAnimation");
}
