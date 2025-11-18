const songs = [
    {
        "id": 32,
        "songName": "Anaadi",
        "artist": "Seedhe Maut",
        "genre": "Hip Hop",
        "image": "assets/images/songs/seedhe-maut/nayaab.png",
        "audioSource": "assets/audios/seedhe-maut/Nayaab/anaadi.mp3"
    },
    {
        "id": 28,
        "songName": "Naraaz",
        "artist": "Seedhe Maut",
        "genre": "Hip Hop",
        "image": "assets/images/songs/seedhe-maut/kshama.png",
        "audioSource": "assets/audios/seedhe-maut/Kshama/naraaz.mp3"
    },
    {
        "id": 57,
        "songName": "DLL",
        "artist": "Yashraj",
        "genre": "Hip Hop",
        "image": "assets/images/songs/yashraj/dll.png",
        "audioSource": "assets/audios/yashraj/dll.mp3"
    },
    {
        "id": 44,
        "songName": "Nayaab",
        "artist": "Seedhe Maut",
        "genre": "Hip Hop",
        "image": "assets/images/songs/seedhe-maut/nayaab.png",
        "audioSource": "assets/audios/seedhe-maut/Nayaab/nayaab.mp3"
    },
    {
        "id": 17,
        "songName": "Plush",
        "artist": "Divine",
        "genre": "Hip Hop",
        "image": "assets/images/songs/divine/gunehgar.png",
        "audioSource": "assets/audios/divine/Gunehgar/plush.mp3"
    },
    {
        "id": 23,
        "songName": "Kohinoor",
        "artist": "Divine",
        "genre": "Hip Hop",
        "image": "assets/images/songs/divine/kohinoor.png",
        "audioSource": "assets/audios/divine/kohinoor.mp3"
    },
    {
        "id": 50,
        "songName": "Raat Ki Rani",
        "artist": "Seedhe Maut",
        "genre": "Hip Hop",
        "image": "assets/images/songs/seedhe-maut/shakti.png",
        "audioSource": "assets/audios/seedhe-maut/Shakti/raat-ki-rani.mp3"
    },
    {
        "id": 3,
        "songName": "Nasamajh",
        "artist": "Aditya Rikhari",
        "genre": "Hip Hop",
        "image": "assets/images/songs/aditya-rikhari/nasamajh.png",
        "audioSource": "assets/audios/aditya-rikhari/nasamajh.mp3"
    },
    {
        "id": 49,
        "songName": "Naksha",
        "artist": "Seedhe Maut",
        "genre": "Hip Hop",
        "image": "assets/images/songs/seedhe-maut/shakti.png",
        "audioSource": "assets/audios/seedhe-maut/Shakti/naksha.mp3"
    },
    {
        "id": 13,
        "songName": "Bornfire",
        "artist": "Divine",
        "genre": "Hip Hop",
        "image": "assets/images/songs/divine/gunehgar.png",
        "audioSource": "assets/audios/divine/Gunehgar/bornfire.mp3"
    },
    {
        "id": 20,
        "songName": "Traffic Jam",
        "artist": "Divine",
        "genre": "Hip Hop",
        "image": "assets/images/songs/divine/gunehgar.png",
        "audioSource": "assets/audios/divine/Gunehgar/traffic-jam.mp3"
    },
    {
        "id": 46,
        "songName": "Teen Dost",
        "artist": "Seedhe Maut",
        "genre": "Hip Hop",
        "image": "assets/images/songs/seedhe-maut/nayaab.png",
        "audioSource": "assets/audios/seedhe-maut/Nayaab/teen-dost.mp3"
    },
    {
        "id": 33,
        "songName": "Batti",
        "artist": "Seedhe Maut",
        "genre": "Hip Hop",
        "image": "assets/images/songs/seedhe-maut/nayaab.png",
        "audioSource": "assets/audios/seedhe-maut/Nayaab/batti.mp3"
    },
    {
        "id": 36,
        "songName": "Dum Ghutte",
        "artist": "Seedhe Maut",
        "genre": "Hip Hop",
        "image": "assets/images/songs/seedhe-maut/nayaab.png",
        "audioSource": "assets/audios/seedhe-maut/Nayaab/dum-ghutte.mp3"
    },
    {
        "id": 40,
        "songName": "Khoj",
        "artist": "Seedhe Maut",
        "genre": "Hip Hop",
        "image": "assets/images/songs/seedhe-maut/nayaab.png",
        "audioSource": "assets/audios/seedhe-maut/Nayaab/khoj.mp3"
    },
    {
        "id": 15,
        "songName": "Gunehgar",
        "artist": "Divine",
        "genre": "Hip Hop",
        "image": "assets/images/songs/divine/gunehgar.png",
        "audioSource": "assets/audios/divine/Gunehgar/gunehgar.mp3"
    },
    {
        "id": 43,
        "songName": "Marne Ke Baad Bhi...",
        "artist": "Seedhe Maut",
        "genre": "Hip Hop",
        "image": "assets/images/songs/seedhe-maut/nayaab.png",
        "audioSource": "assets/audios/seedhe-maut/Nayaab/marne-ke-baad-bhi....mp3"
    },
    {
        "id": 5,
        "songName": "Samjho Na",
        "artist": "Aditya Rikhari",
        "genre": "Hip Hop",
        "image": "assets/images/songs/aditya-rikhari/samjho-na.png",
        "audioSource": "assets/audios/aditya-rikhari/samjho-na.mp3"
    },
    {
        "id": 2,
        "songName": "Kya Karein",
        "artist": "Aditya Rikhari",
        "genre": "Hip Hop",
        "image": "assets/images/songs/aditya-rikhari/kya-karein.png",
        "audioSource": "assets/audios/aditya-rikhari/kya-karein.mp3"
    },
    {
        "id": 14,
        "songName": "Flex Kar",
        "artist": "Divine",
        "genre": "Hip Hop",
        "image": "assets/images/songs/divine/gunehgar.png",
        "audioSource": "assets/audios/divine/Gunehgar/flex-kar.mp3"
    },
    {
        "id": 10,
        "songName": "Baazigar",
        "artist": "Divine",
        "genre": "Hip Hop",
        "image": "assets/images/songs/divine/gunehgar.png",
        "audioSource": "assets/audios/divine/Gunehgar/baazigar.mp3"
    },
    {
        "id": 30,
        "songName": "Round 3",
        "artist": "Seedhe Maut",
        "genre": "Hip Hop",
        "image": "assets/images/songs/seedhe-maut/kshama.png",
        "audioSource": "assets/audios/seedhe-maut/Kshama/round-3.mp3"
    },
    {
        "id": 27,
        "songName": "Moon Comes Up",
        "artist": "Seedhe Maut",
        "genre": "Hip Hop",
        "image": "assets/images/songs/seedhe-maut/kshama.png",
        "audioSource": "assets/audios/seedhe-maut/Kshama/moon-comes-up.mp3"
    },
    {
        "id": 42,
        "songName": "Maina",
        "artist": "Seedhe Maut",
        "genre": "Hip Hop",
        "image": "assets/images/songs/seedhe-maut/nayaab.png",
        "audioSource": "assets/audios/seedhe-maut/Nayaab/maina.mp3"
    },
    {
        "id": 8,
        "songName": "Husn",
        "artist": "Anuv Jain",
        "genre": "Hip Hop",
        "image": "assets/images/songs/anuv-jain/husn.png",
        "audioSource": "assets/audios/anuv-jain/husn.mp3"
    },
    {
        "id": 54,
        "songName": "SRK",
        "artist": "Seedhe Maut",
        "genre": "Hip Hop",
        "image": "assets/images/songs/seedhe-maut/srk.png",
        "audioSource": "assets/audios/seedhe-maut/srk.mp3"
    },
    {
        "id": 4,
        "songName": "Sahiba",
        "artist": "Aditya Rikhari",
        "genre": "Hip Hop",
        "image": "assets/images/songs/aditya-rikhari/sahiba.png",
        "audioSource": "assets/audios/aditya-rikhari/sahiba.mp3"
    },
    {
        "id": 19,
        "songName": "Street Lori",
        "artist": "Divine",
        "genre": "Hip Hop",
        "image": "assets/images/songs/divine/gunehgar.png",
        "audioSource": "assets/audios/divine/Gunehgar/street-lori.mp3"
    },
    {
        "id": 25,
        "songName": "Gourmet Shit!",
        "artist": "Seedhe Maut",
        "genre": "Hip Hop",
        "image": "assets/images/songs/seedhe-maut/kshama.png",
        "audioSource": "assets/audios/seedhe-maut/Kshama/gourmet-shit!.mp3"
    },
    {
        "id": 41,
        "songName": "Kohra",
        "artist": "Seedhe Maut",
        "genre": "Hip Hop",
        "image": "assets/images/songs/seedhe-maut/nayaab.png",
        "audioSource": "assets/audios/seedhe-maut/Nayaab/kohra.mp3"
    },
    {
        "id": 39,
        "songName": "Jua",
        "artist": "Seedhe Maut",
        "genre": "Hip Hop",
        "image": "assets/images/songs/seedhe-maut/nayaab.png",
        "audioSource": "assets/audios/seedhe-maut/Nayaab/jua.mp3"
    },
    {
        "id": 58,
        "songName": "Gati",
        "artist": "Yashraj",
        "genre": "Hip Hop",
        "image": "assets/images/songs/yashraj/gati.png",
        "audioSource": "assets/audios/yashraj/gati.mp3"
    },
    {
        "id": 18,
        "songName": "Sitara",
        "artist": "Divine",
        "genre": "Hip Hop",
        "image": "assets/images/songs/divine/gunehgar.png",
        "audioSource": "assets/audios/divine/Gunehgar/sitara.mp3"
    },
    {
        "id": 9,
        "songName": "Akela",
        "artist": "Divine",
        "genre": "Hip Hop",
        "image": "assets/images/songs/divine/gunehgar.png",
        "audioSource": "assets/audios/divine/Gunehgar/akela.mp3"
    },
    {
        "id": 31,
        "songName": "Shakti Aur Kshama",
        "artist": "Seedhe Maut",
        "genre": "Hip Hop",
        "image": "assets/images/songs/seedhe-maut/kshama.png",
        "audioSource": "assets/audios/seedhe-maut/Kshama/shakti-aur-kshama.mp3"
    },
    {
        "id": 56,
        "songName": "Dhundhala",
        "artist": "Yashraj",
        "genre": "Hip Hop",
        "image": "assets/images/songs/yashraj/dhundhala.png",
        "audioSource": "assets/audios/yashraj/dhundhala.mp3"
    },
    {
        "id": 38,
        "songName": "Hoshiyaar",
        "artist": "Seedhe Maut",
        "genre": "Hip Hop",
        "image": "assets/images/songs/seedhe-maut/nayaab.png",
        "audioSource": "assets/audios/seedhe-maut/Nayaab/hoshiyaar.mp3"
    },
    {
        "id": 29,
        "songName": "RED",
        "artist": "Seedhe Maut",
        "genre": "Hip Hop",
        "image": "assets/images/songs/seedhe-maut/kshama.png",
        "audioSource": "assets/audios/seedhe-maut/Kshama/red.mp3"
    },
    {
        "id": 60,
        "songName": "Ruh",
        "artist": "Yashraj",
        "genre": "Hip Hop",
        "image": "assets/images/songs/yashraj/ruh.png",
        "audioSource": "assets/audios/yashraj/ruh.mp3"
    },
    {
        "id": 55,
        "songName": "Bura Bhala",
        "artist": "Yashraj",
        "genre": "Hip Hop",
        "image": "assets/images/songs/yashraj/bura-bhala.png",
        "audioSource": "assets/audios/yashraj/bura-bhala.mp3"
    },
    {
        "id": 26,
        "songName": "ICE",
        "artist": "Seedhe Maut",
        "genre": "Hip Hop",
        "image": "assets/images/songs/seedhe-maut/kshama.png",
        "audioSource": "assets/audios/seedhe-maut/Kshama/ice.mp3"
    },
    {
        "id": 16,
        "songName": "Hitman",
        "artist": "Divine",
        "genre": "Hip Hop",
        "image": "assets/images/songs/divine/gunehgar.png",
        "audioSource": "assets/audios/divine/Gunehgar/hitman.mp3"
    },
    {
        "id": 1,
        "songName": "Faasle",
        "artist": "Aditya Rikhari",
        "genre": "Hip Hop",
        "image": "assets/images/songs/aditya-rikhari/faasle.png",
        "audioSource": "assets/audios/aditya-rikhari/faasle.mp3"
    },
    {
        "id": 35,
        "songName": "Choti Soch",
        "artist": "Seedhe Maut",
        "genre": "Hip Hop",
        "image": "assets/images/songs/seedhe-maut/nayaab.png",
        "audioSource": "assets/audios/seedhe-maut/Nayaab/choti-soch.mp3"
    },
    {
        "id": 48,
        "songName": "Khush Nahi",
        "artist": "Seedhe Maut",
        "genre": "Hip Hop",
        "image": "assets/images/songs/seedhe-maut/shakti.png",
        "audioSource": "assets/audios/seedhe-maut/Shakti/khush-nahi.mp3"
    },
    {
        "id": 52,
        "songName": "Chalo Chalein",
        "artist": "Seedhe Maut",
        "genre": "Hip Hop",
        "image": "assets/images/songs/seedhe-maut/chalo-chalein.png",
        "audioSource": "assets/audios/seedhe-maut/chalo-chalein.mp3"
    },
    {
        "id": 24,
        "songName": "Brahamachari",
        "artist": "Seedhe Maut",
        "genre": "Hip Hop",
        "image": "assets/images/songs/seedhe-maut/kshama.png",
        "audioSource": "assets/audios/seedhe-maut/Kshama/brahamachari.mp3"
    },
    {
        "id": 7,
        "songName": "Gul",
        "artist": "Anuv Jain",
        "genre": "Hip Hop",
        "image": "assets/images/songs/anuv-jain/gul.png",
        "audioSource": "assets/audios/anuv-jain/gul.mp3"
    },
    {
        "id": 45,
        "songName": "Rajdhani",
        "artist": "Seedhe Maut",
        "genre": "Hip Hop",
        "image": "assets/images/songs/seedhe-maut/nayaab.png",
        "audioSource": "assets/audios/seedhe-maut/Nayaab/rajdhani.mp3"
    },
    {
        "id": 47,
        "songName": "Toh Kya",
        "artist": "Seedhe Maut",
        "genre": "Hip Hop",
        "image": "assets/images/songs/seedhe-maut/nayaab.png",
        "audioSource": "assets/audios/seedhe-maut/Nayaab/toh-kya.mp3"
    },
    {
        "id": 34,
        "songName": "Chidiya Udd",
        "artist": "Seedhe Maut",
        "genre": "Hip Hop",
        "image": "assets/images/songs/seedhe-maut/nayaab.png",
        "audioSource": "assets/audios/seedhe-maut/Nayaab/chidiya-udd.mp3"
    },
    {
        "id": 12,
        "songName": "Blessings",
        "artist": "Divine",
        "genre": "Hip Hop",
        "image": "assets/images/songs/divine/gunehgar.png",
        "audioSource": "assets/audios/divine/Gunehgar/blessings.mp3"
    },
    {
        "id": 6,
        "songName": "Teri Yaad",
        "artist": "Aditya Rikhari",
        "genre": "Hip Hop",
        "image": "assets/images/songs/aditya-rikhari/teri-yaad.png",
        "audioSource": "assets/audios/aditya-rikhari/teri-yaad.mp3"
    },
    {
        "id": 22,
        "songName": "Satya",
        "artist": "Divine",
        "genre": "Hip Hop",
        "image": "assets/images/songs/divine/punya-paap.png",
        "audioSource": "assets/audios/divine/Punya Paap/satya.mp3"
    },
    {
        "id": 37,
        "songName": "Gandi Aulaad",
        "artist": "Seedhe Maut",
        "genre": "Hip Hop",
        "image": "assets/images/songs/seedhe-maut/nayaab.png",
        "audioSource": "assets/audios/seedhe-maut/Nayaab/gandi-aulaad.mp3"
    },
    {
        "id": 59,
        "songName": "Hausla",
        "artist": "Yashraj",
        "genre": "Hip Hop",
        "image": "assets/images/songs/yashraj/hausla.png",
        "audioSource": "assets/audios/yashraj/hausla.mp3"
    },
    {
        "id": 21,
        "songName": "3:59 AM",
        "artist": "Divine",
        "genre": "Hip Hop",
        "image": "assets/images/songs/divine/punya-paap.png",
        "audioSource": "assets/audios/divine/Punya Paap/3_59-am.mp3"
    },
    {
        "id": 51,
        "songName": "Soyi Nahi",
        "artist": "Seedhe Maut",
        "genre": "Hip Hop",
        "image": "assets/images/songs/seedhe-maut/shakti.png",
        "audioSource": "assets/audios/seedhe-maut/Shakti/soyi-nahi.mp3"
    },
    {
        "id": 53,
        "songName": "Namuna",
        "artist": "Seedhe Maut",
        "genre": "Hip Hop",
        "image": "assets/images/songs/seedhe-maut/namuna.png",
        "audioSource": "assets/audios/seedhe-maut/namuna.mp3"
    },
    {
        "id": 11,
        "songName": "Bhookh",
        "artist": "Divine",
        "genre": "Hip Hop",
        "image": "assets/images/songs/divine/gunehgar.png",
        "audioSource": "assets/audios/divine/Gunehgar/bhookh.mp3"
    }
]