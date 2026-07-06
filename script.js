console.log('Lets write JS');

async function getSongs() {
    let a = await fetch("http://127.0.0.1:5500/songs/");
    let response = await a.text();

    let div = document.createElement("div");
    div.innerHTML = response;

    let as = div.getElementsByTagName("a");
    let songs = [];

    for (let i = 0; i < as.length; i++) {
        let href = as[i].href;

        if (href.endsWith(".mp3")) {
            songs.push(href);
        }
    }
    return songs;
}

async function main() {
    let songs = await getSongs();
    console.log(songs);

    let songul = document.querySelector(".songList ul");

    for (const song of songs) {
        let songName = decodeURIComponent(song.split("/songs/")[1]);
        songul.innerHTML += `<li>
    <img class="invert musicIcon" src="music.svg" alt="">
    
    <div class="info">
        <div class="songName">${songName}</div>
        <div class="songArtist">Unknown Artist</div>
    </div>

    <div class="playnow">
        <span>Play Now</span>
        <img class="invert" src="playnow.svg" alt="">
    </div>
</li>`;
    }
}

main();