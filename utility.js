function createArtistFilterOptions() {
	const artists = [];

	songs.forEach((song) => (!artists.includes(song.artist)) && artists.push(song.artist));

	artists.forEach((artist) => {
		const artistOptionEle = document.createElement('option');
		artistOptionEle.setAttribute('value', artist);
		artistOptionEle.textContent = artist;
		filterByArtistMenu.appendChild(artistOptionEle);
	})
}


function createSongListItemElements(songList) {
	songList.forEach(song => {
		const { id, songName, artist, image } = song;
		const params = [id, songName, image, artist, `add-circled-${themeMode}`];
		const listItemEle = getListItemEle(params);

		listItemEle.classList.add('songs');
		listItemEle.querySelector('.card-utility').addEventListener('click', addToPlaylist);
		listItemEle.querySelector('.card').addEventListener('click', () => renderCurrentSong(song, songsList));
		listItemEle.setAttribute('id', `${id}-g`);
		song.songEle = listItemEle;
	});
}


function deletePlaylist(playlist) {
	const targetPlaylistIndex = allPlaylists.findIndex((p) => p.name === playlist.name);
	allPlaylists.splice(targetPlaylistIndex, 1);
	console.log(currentPlaylist, playlist);
	if (playlist !== currentPlaylist)
		showPlaylistSongs(currentPlaylist, false);
	else
		showPlaylistSongs({ songs: [] }, false, true);
}


function disableSongPlayer() {
	const songInfo = document.getElementById('song-info');

	songInfo.innerHTML = `
		<div class="not-playing-thumbnail">
			<img src="assets/images/icons/no-music-${themeMode}.png" alt="no-music-img">
		</div>
		<p>Not Playing</p>
		<p>N/A</p>
	`
	audioEle.setAttribute('src', '');
	nextSongBtn.classList.remove('hover', 'active');
	previousSongBtn.classList.remove('hover', 'active');
	addToPlaylistBtn.classList.remove('hover', 'active');
	changeSongPlayerCursorStyle('not-allowed');
	currentSong = {};
}


function changeSongPlayerCursorStyle(cursorStyle) {
	nextSongBtn.style.cursor = cursorStyle;
	previousSongBtn.style.cursor = cursorStyle;
	addToPlaylistBtn.style.cursor = cursorStyle;
	audioEle.style.cursor = cursorStyle;
}

function changeSong(k) {
	let { songList, songListIndex } = currentSong;
	console.log(currentSong);
	if (songList && songList.length > 1) {
		const l = songList.length;
		const i = songListIndex;
		let changedSongIndex = (k >= 1) ? ((i + k) % l) : ((i + (l + k)) % l);
		const changedSong = songList[changedSongIndex];
		renderCurrentSong(changedSong, songList);
	}

}


function loadAllPlaylists() {
	const localAllPlaylists = localStorage.getItem('allPlaylists');
	if (localAllPlaylists)
		allPlaylists = JSON.parse(localAllPlaylists);
}


function playPauseAudio() {
	if (audioEle.getAttribute('src'))
		(audioEle.paused) ? audioEle.play() : audioEle.pause();
};