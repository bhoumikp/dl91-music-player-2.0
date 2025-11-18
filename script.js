const filterByArtistMenu = document.getElementById('filter-by-menu');
const allSongsContainer = document.getElementById('all-songs-container');
const audioEle = document.getElementById('player-audio');
const previousSongBtn = document.getElementById('previous-song-btn');
const nextSongBtn = document.getElementById('next-song-btn');
const createPlaylistBtn = document.getElementById('create-playlist-btn');
const addToPlaylistBtn = document.querySelector('.song-player-controls img');
const newPlaylistInput = document.getElementById('new-playlist-input');
const searchInput = document.getElementById('search-input');
const searchResultsContainer = document.getElementById('search-results-container');
const clearTextBtns = document.querySelectorAll('.clear-icon');
const themeToggleBtn = document.querySelector('.toggle-btn');


const allSongs = songs.map(song => { return { ...song } });
let allPlaylists = [];
let songsList = [];
let currentSong = {};
let currentPlaylist = {};
let isDark = true;
let themeMode = (isDark) ? 'dark' : 'light';


// Main Functions
function showSongs() {
	const currentArtist = filterByArtistMenu.value;
	const filteredSongs = allSongs.filter((song) => song.artist === currentArtist);
	songsList = (currentArtist === 'All') ? allSongs : filteredSongs;

	allSongsContainer.innerHTML = '';

	if (!songsList.length) {
		const naTitle = `No song found for this artist <b>${currentArtist}</b>.`;
		return allSongsContainer.appendChild(handleNATitle(naTitle));
	}

	songsList.forEach((song) => {
		allSongsContainer.appendChild(song.songEle);
	});

	const allSongsHeadingCount = document.querySelector('#all-songs-section .songs-list-count-span');
	allSongsHeadingCount.textContent = `(${songsList.length})`;

	handleAddToPlaylistIcons();
}


function renderCurrentSong(song, songList) {
	const { id, songName, artist, image, audioSource } = song;
	const songInfoEle = document.getElementById('song-info');

	if (currentSong.id === id && currentSong.songList === songList) {
		return playPauseAudio(audioEle);
	}

	const songListIndex = songList.findIndex((filteredSong) => filteredSong == song);
	currentSong = {
		id,
		songList,
		songListIndex,
		songEle: song.songEle,
		isPlaying: !this.isPlaying
	};

	songInfoEle.innerHTML = '';

	const songImgEle = document.createElement('img');
	songImgEle.setAttribute('src', image);
	songImgEle.classList.add('song-player-thumbnail');

	const songNameEle = document.createElement('p');
	songNameEle.textContent = songName;

	const artistEle = document.createElement('p');
	artistEle.textContent = artist;

	audioEle.innerHTML = '';
	audioEle.setAttribute('src', audioSource);

	songInfoEle.append(songImgEle, songNameEle, artistEle);

	previousSongBtn.classList.add('hover', 'active');
	nextSongBtn.classList.add('hover', 'active');
	addToPlaylistBtn.classList.add('hover', 'active');
	changeSongPlayerCursorStyle('pointer');

	if (songList.length <= 1) {
		nextSongBtn.classList.remove('hover', 'active');
		previousSongBtn.classList.remove('hover', 'active');
	}

	handleAddToPlaylistIcons();
}


function addToPlaylist(e) {
	e.preventDefault();

	if (!currentPlaylist.songs)
		return alert("Please select any playlist to add songs!");

	const addBtnContainer = e.target.parentElement.parentElement;
	const addBtnId = addBtnContainer.getAttribute('id');
	const songToFind = (addBtnId !== 'song-player-container') ? addBtnId.split('-')[0] : currentSong.id;
	const song = { ...songs.find((song) => song.id == songToFind) };

	const isSongInCurrentPlaylist = currentPlaylist.songs.some((s) => song.id === s.id);
	const songIndex = currentPlaylist.songs.findIndex((s) => s.id === song.id);

	if (isSongInCurrentPlaylist) {
		currentPlaylist.songs.splice(songIndex, 1);
		if (song.id === currentSong.id) {
			if (currentPlaylist.songs.length)
				renderCurrentSong(currentPlaylist.songs[songIndex], currentPlaylist.songs);
			else
				disableSongPlayer();
		}
	}
	else {
		currentPlaylist.songs.push(song);
	}

	showPlaylistSongs(currentPlaylist, false);
	handleAddToPlaylistIcons();
}


function createPlaylist() {
	const newPlaylistName = newPlaylistInput.value.trim();

	if (!newPlaylistName)
		return alert(`Please enter playlist name!`);

	if (allPlaylists.some((playlist) => playlist.name === newPlaylistName))
		return alert(`"${newPlaylistName}" is already created.`);

	const newPlaylist = {
		id: allPlaylists.length + 1,
		name: newPlaylistName,
		songs: []
	}
	allPlaylists.push(newPlaylist);
	localStorage.setItem('allPlaylists', JSON.stringify(allPlaylists));
	newPlaylistInput.value = '';
	updatePlaylists();
}


function updatePlaylists() {
	const allPlaylistNA = document.getElementById('all-playlists-na');
	allPlaylistNA.style.display = (allPlaylists.length) ? 'none' : 'block';

	const allPlaylistsContainer = document.getElementById('all-playlists-container');
	const playlistIconPath = 'assets/images/icons/playlist.png';

	const allPlaylistsHeadingCount = document.querySelector('#all-playlists-heading span');
	allPlaylistsHeadingCount.textContent = `(${allPlaylists.length})`;

	allPlaylistsContainer.innerHTML = '';
	allPlaylists.forEach((playlist, index) => {
		const { id, name, songs } = playlist;
		const playlistSize = songs.length;
		const params = [id, name, playlistIconPath, `${playlistSize} Songs`, `delete-${themeMode}`];
		const listItemEle = getListItemEle(params);

		if (currentPlaylist && currentPlaylist === playlist) {
			listItemEle.classList.add('playing');
			listItemEle.classList.remove('list-item-hover');
		}

		listItemEle.classList.remove('list-item-thumbnail-hover');
		listItemEle.querySelector('.card-utility img').addEventListener('click', () => deletePlaylist(playlist));
		listItemEle.querySelector('.card').addEventListener('click', () => {
			if (currentSong.songList === playlist.songs) {
				return playPauseAudio(audioEle);
			}
			showPlaylistSongs(playlist, true);
		});
		allPlaylistsContainer.appendChild(listItemEle);
	});
}


function showPlaylistSongs(playlist, autoplay, reset = false) {
	localStorage.setItem('allPlaylists', JSON.stringify(allPlaylists));
	currentPlaylist = playlist;
	updatePlaylists();
	handleAddToPlaylistIcons();

	const currentPlaylistHeadingCount = document.querySelector('#current-playlist-heading span');
	currentPlaylistHeadingCount.textContent = `(${playlist.songs.length})`;

	const currentPlaylistContainer = document.getElementById("current-playlist-container");
	currentPlaylistContainer.innerHTML = '';

	const currentPlaylistNA = document.getElementById('current-playlists-na');
	currentPlaylistNA.style.display = (playlist.songs.length) ? "none" : "block";


	if (!currentPlaylist.songs.length) {
		if (reset) currentPlaylist = {};
		currentPlaylistNA.innerHTML = (!currentPlaylist.id) ?
			'No playlist selected.' :
			'Selected Playlist is <b>empty</b>.';
		return (currentSong.songList !== songsList) && disableSongPlayer();
	}


	playlist.songs.forEach((song) => {
		const { id, songName, artist, image } = song;
		const listItemEle = getListItemEle([id, songName, image, artist, `added-orange`]);

		listItemEle.classList.add('songs');

		listItemEle.querySelector('.card-utility').addEventListener('click', addToPlaylist);
		listItemEle.querySelector('.card').addEventListener('click', () => renderCurrentSong(song, playlist.songs));

		listItemEle.classList.add('current-playlist-song');
		listItemEle.setAttribute('id', `${id}-cp`);
		currentPlaylistContainer.appendChild(listItemEle);
		song.songEle = listItemEle;
	});

	if (autoplay)
		renderCurrentSong(playlist.songs[0], playlist.songs);
}


function getListItemEle(itemDetails) {
	const [id, itemName, thumbnail, itemDesc, utilityName] = itemDetails;
	const listItem = document.createElement('li');
	listItem.classList.add('list-item', 'list-item-hover', 'list-item-thumbnail-hover');

	const card = document.createElement('div');
	card.classList.add('card');
	card.innerHTML = `
			<div class="thumbnail">
				<img src=${thumbnail} alt="${itemName}-cover">
			</div>
			<div class="card-info">
				<p class="item-name">${itemName}</p>
				<p>${itemDesc}</p>
			</div>
		`;

	const cardUtility = document.createElement('div');
	cardUtility.classList.add('card-utility', 'hover', 'active');

	const utilityImg = document.createElement('img');
	utilityImg.setAttribute('src', `assets/images/icons/${utilityName}.png`);
	utilityImg.setAttribute('alt', `${utilityName}-option`);
	cardUtility.appendChild(utilityImg);

	listItem.append(card, cardUtility);
	return listItem;
}


function showSearchResults(e) {
	const userInput = e.currentTarget.value.toLowerCase();

	if (!userInput) {
		e.currentTarget.nextElementSibling.classList.remove('fa-xmark')
		searchResultsContainer.style.display = 'none';
		return searchResultsContainer.innerHTML = '';
	}

	e.currentTarget.nextElementSibling.classList.add('fa-xmark');
	searchResultsContainer.style.display = 'block';
	const matchedSongs = allSongs.filter((song) => song.songName.toLowerCase().includes(userInput));
	const matchedPlaylists = allPlaylists.filter((playlist) => playlist.name.toLowerCase().includes(userInput));

	searchResultsContainer.innerHTML = '';
	if (!matchedSongs.length && !matchedPlaylists.length) {
		const naTitle = `No song or playlist found for <b>${userInput}</b>.`;
		searchResultsContainer.appendChild(handleNATitle(naTitle));
	}

	matchedSongs.forEach((song) => {
		const { id, songName, image, artist } = song;
		const listItem = getListItemEle([id, songName, image, artist, `add-circled-${themeMode}`]);
		listItem.querySelector('.card-utility').addEventListener('click', addToPlaylist);
		listItem.querySelector('.card').addEventListener('click', () => renderCurrentSong(song, allSongs));
		listItem.setAttribute('id', `${id}-g`);

		if (currentPlaylist.songs) {
			const isSongInCurrentPlaylist = currentPlaylist.songs.some((s) => song.id === s.id);
			const songListAddBtn = listItem.querySelector('.card-utility img');
			const imgPath = (isSongInCurrentPlaylist) ? 'assets/images/icons/added-orange.png' : `assets/images/icons/add-circled-${themeMode}.png`;
			songListAddBtn.setAttribute('src', imgPath);
		}

		searchResultsContainer.append(listItem);
	})

	matchedPlaylists.forEach((playlist) => {
		const playlistIconPath = 'assets/images/icons/playlist.png';
		const { id, name, songs } = playlist;
		const playlistSize = songs.length;
		const params = [id, name, playlistIconPath, `${playlistSize} Songs`, `delete-${themeMode}`];
		const listItem = getListItemEle(params);
		listItem.querySelector('.card-utility img').addEventListener('click', () => deletePlaylist(playlist));
		listItem.querySelector('.card').addEventListener('click', () => {
			if (currentSong.songList === playlist.songs) {
				return playPauseAudio(audioEle);
			}
			showPlaylistSongs(playlist, true);
		});
		searchResultsContainer.appendChild(listItem);
	})
}


// Handlers
function handleAddToPlaylistIcons() {
	if (!currentPlaylist.songs)
		return;

	let addImgPath = `assets/images/icons/add-circled-${themeMode}.png`;
	let addedImgPath = 'assets/images/icons/added-orange.png';

	songsList.forEach((song) => {
		const isSongInCurrentPlaylist = currentPlaylist.songs.some((s) => song.id === s.id);
		const songListAddBtn = song.songEle.querySelector('.card-utility img');
		const imgPath = (isSongInCurrentPlaylist) ? addedImgPath : addImgPath;
		songListAddBtn.setAttribute('src', imgPath);
	});

	addImgPath = `assets/images/icons/playlist-add-${themeMode}.png`;
	addedImgPath = 'assets/images/icons/playlist-added-orange.png';
	const isSongInCurrentPlaylist = currentPlaylist.songs.some((s) => currentSong.id === s.id);
	const imgPath = (isSongInCurrentPlaylist) ? addedImgPath : addImgPath;
	addToPlaylistBtn.setAttribute('src', imgPath);
}


function handleThemeMode() {
	document.body.classList.add((isDark) ? 'dark' : 'light');
	document.body.classList.remove((isDark) ? 'light' : 'dark');

	const themeModeName = document.querySelector('.theme-toggle-container p');
	themeModeName.textContent = themeMode.replace(themeMode[0], themeMode[0].toUpperCase());

	const defaulImagePath = 'assets/images/icons'
	const bannerLogo = document.getElementById('brand-logo-img');
	const createPlaylistImg = createPlaylistBtn.querySelector('img');
	const noMusicImg = document.querySelector('.not-playing-thumbnail img');
	const utilityImages = document.querySelectorAll('.card-utility img');

	bannerLogo.setAttribute('src', `${defaulImagePath}/brand-logo-${themeMode}.png`);
	addToPlaylistBtn.setAttribute('src', `${defaulImagePath}/playlist-add-${themeMode}.png`);
	createPlaylistImg.setAttribute('src', `${defaulImagePath}/plus-${themeMode}.png`);

	if (noMusicImg)
		noMusicImg.setAttribute('src', `${defaulImagePath}/no-music-${themeMode}.png`);

	utilityImages.forEach((img) => {
		const wordToReplace = (isDark) ? 'light' : 'dark';
		let imgPath = img.getAttribute('src');
		imgPath = imgPath.replace(wordToReplace, themeMode);
		img.setAttribute('src', imgPath);
	});
};


function handleNATitle(title) {
	const naTitleEle = document.createElement('p');
	naTitleEle.classList.add('na-title');
	naTitleEle.innerHTML = title;
	return naTitleEle;
}


// Evenet Listeners

searchInput.addEventListener('input', showSearchResults);

searchInput.addEventListener('focus', () => {
	if (searchInput.value)
		searchResultsContainer.style.display = 'block';
});

searchResultsContainer.addEventListener('click', () => {
	searchInput.value = '';
	searchResultsContainer.style.display = 'none';
});

themeToggleBtn.addEventListener('click', () => {
	themeToggleBtn.classList.toggle('switch-mode');
	isDark = !isDark;
	themeMode = (isDark) ? 'dark' : 'light';
	handleThemeMode();
});

filterByArtistMenu.addEventListener('change', showSongs);

previousSongBtn.addEventListener('click', () => changeSong(-1));

nextSongBtn.addEventListener('click', () => changeSong(1));

audioEle.addEventListener('ended', () => changeSong(1));

addToPlaylistBtn.addEventListener('click', (e) => {
	if (!Object.keys(currentSong).length)
		return;
	addToPlaylist(e)
});


newPlaylistInput.addEventListener('input', (e) => {
	(e.currentTarget.value) ?
		e.currentTarget.nextElementSibling.classList.add('fa-xmark') :
		e.currentTarget.nextElementSibling.classList.remove('fa-xmark')
});

newPlaylistInput.addEventListener('keydown', (e) => {
	if ((e.key === 'Enter')) {
		createPlaylist();
		e.target.nextElementSibling.classList.remove('fa-xmark');
	}
});

createPlaylistBtn.addEventListener('click', (e) => {
	createPlaylist()
	e.target.previousElementSibling.classList.remove('fa-xmark');
});

clearTextBtns.forEach((btns) => {
	btns.addEventListener('click', (e) => {
		e.currentTarget.previousElementSibling.value = '';
		e.currentTarget.classList.remove('fa-xmark');
	});
});

document.addEventListener('keydown', (e) => {
	if (e.key === ' ' && e.target.tagName !== 'INPUT') {
		e.preventDefault();
		playPauseAudio(audioEle);
	}
});

document.addEventListener('click', (e) => {
	if (e.target !== searchResultsContainer && e.target !== searchInput)
		searchResultsContainer.style.display = 'none';
})

document.addEventListener('DOMContentLoaded', () => {
	loadAllPlaylists();
	createArtistFilterOptions();
	createSongListItemElements(allSongs);
	showSongs();
	updatePlaylists();
	disableSongPlayer();
	handleThemeMode();
});
