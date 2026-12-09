function toggleVideo(playerId, button, videoId, label) {
    const player = document.getElementById(playerId);
    if (player.hidden) {
        player.innerHTML = '<iframe title="YouTube player" referrerpolicy="strict-origin-when-cross-origin" src="https://www.youtube.com/embed/' + videoId + '?autoplay=1" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>';
        player.hidden = false;
        button.textContent = label === "Listen to Song" ? "Hide Player" : "Hide Video";
    } else {
        player.innerHTML = "";
        player.hidden = true;
        button.textContent = label;
    }
}
