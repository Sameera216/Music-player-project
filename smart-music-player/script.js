

const player = document.getElementById("player");
const source = document.getElementById("audioSource");

const similarityMap = {
  "Aaruyire": [
    "Mast Magan",
    "Baila Conmigo Selena Gomez 128 Kbps (1)",
    "Kaarkuzhal-Kadavaiye-MassTamilan.com",
    "Para-Para",
    "dil kya kiya"
  ],
  "Agasatha": [
    "Unakku-Thaan-MassTamilan.dev",
    "Kannadi Poove",
    "dil kya kiya",
    "Para-Para",
    "Kaarkuzhal-Kadavaiye-MassTamilan.com"
  ],
  "Ambikapathy": [
    "Bhool bhulaya",
    "Muththa-Mazhai-(Chinmayi-Version)-MassTamilan.dev",
    "Baila Conmigo Selena Gomez 128 Kbps (1)",
    "Naan-Un",
    "Mast Magan"
  ],
  "Baila Conmigo Selena Gomez 128 Kbps (1)": [
    "Aaruyire",
    "Mast Magan",
    "Kaarkuzhal-Kadavaiye-MassTamilan.com",
    "Para-Para",
    "dil kya kiya"
  ],
  "Bhool bhulaya": [
    "Muththa-Mazhai-(Chinmayi-Version)-MassTamilan.dev",
    "Naan-Un",
    "Perfect-(Mr-Jat.in)",
    "Ambikapathy",
    "Idhazhin Oram (The Innocence of Love)"
  ],
  "dil kya kiya": [
    "Para-Para",
    "Kaarkuzhal-Kadavaiye-MassTamilan.com",
    "Unakku-Thaan-MassTamilan.dev",
    "Agasatha",
    "Aaruyire"
  ],
  "Drivers License (PenduJatt.Com.Se)": [
    "Naan-Nee-MassTamilan.io",
    "Kannadi Poove",
    "Agasatha",
    "Unakku-Thaan-MassTamilan.dev",
    "dil kya kiya"
  ],
  "hawaa banke": [
    "Idhazhin Oram (The Innocence of Love)",
    "Perfect-(Mr-Jat.in)",
    "Naan-Un",
    "Muththa-Mazhai-(Chinmayi-Version)-MassTamilan.dev",
    "Bhool bhulaya"
  ],
  "Idhazhin Oram (The Innocence of Love)": [
    "hawaa banke",
    "Perfect-(Mr-Jat.in)",
    "Naan-Un",
    "Muththa-Mazhai-(Chinmayi-Version)-MassTamilan.dev",
    "Bhool bhulaya"
  ],
  "Kaarkuzhal-Kadavaiye-MassTamilan.com": [
    "Para-Para",
    "dil kya kiya",
    "Aaruyire",
    "Mast Magan",
    "Baila Conmigo Selena Gomez 128 Kbps (1)"
  ],
  "Kadhal-Sadugudu": [
    "hawaa banke",
    "Idhazhin Oram (The Innocence of Love)",
    "Perfect-(Mr-Jat.in)",
    "Naan-Un",
    "Muththa-Mazhai-(Chinmayi-Version)-MassTamilan.dev"
  ],
  "Kannadi Poove": [
    "Agasatha",
    "Unakku-Thaan-MassTamilan.dev",
    "dil kya kiya",
    "Para-Para",
    "Kaarkuzhal-Kadavaiye-MassTamilan.com"
  ],
  "Mast Magan": [
    "Aaruyire",
    "Baila Conmigo Selena Gomez 128 Kbps (1)",
    "Kaarkuzhal-Kadavaiye-MassTamilan.com",
    "Para-Para",
    "dil kya kiya"
  ],
  "Muththa-Mazhai-(Chinmayi-Version)-MassTamilan.dev": [
    "Naan-Un",
    "Bhool bhulaya",
    "Perfect-(Mr-Jat.in)",
    "Ambikapathy",
    "Idhazhin Oram (The Innocence of Love)"
  ],
  "Naan-Nee-MassTamilan.io": [
    "Drivers License (PenduJatt.Com.Se)",
    "Kannadi Poove",
    "Agasatha",
    "Unakku-Thaan-MassTamilan.dev",
    "dil kya kiya"
  ],
  "Naan-Un": [
    "Muththa-Mazhai-(Chinmayi-Version)-MassTamilan.dev",
    "Bhool bhulaya",
    "Perfect-(Mr-Jat.in)",
    "Ambikapathy",
    "Idhazhin Oram (The Innocence of Love)"
  ],
  "Para-Para": [
    "dil kya kiya",
    "Kaarkuzhal-Kadavaiye-MassTamilan.com",
    "Unakku-Thaan-MassTamilan.dev",
    "Aaruyire",
    "Mast Magan"
  ],
  "Perfect-(Mr-Jat.in)": [
    "Naan-Un",
    "Muththa-Mazhai-(Chinmayi-Version)-MassTamilan.dev",
    "Idhazhin Oram (The Innocence of Love)",
    "Bhool bhulaya",
    "hawaa banke"
  ],
  "Unakku-Thaan-MassTamilan.dev": [
    "Agasatha",
    "dil kya kiya",
    "Kannadi Poove",
    "Para-Para",
    "Kaarkuzhal-Kadavaiye-MassTamilan.com"
  ]

};

let queue = [];
let currentIndex = 0;

function playSong(songFileName) {
  console.log("User clicked:", songFileName);
  source.src = songs/${songFileName};
  player.load();
  player.play();

  queue = [songFileName, ...(similarityMap[songFileName] || [])];
  currentIndex = 0;
}

player.addEventListener("ended", () => {
  currentIndex++;
  if (queue[currentIndex]) {
    console.log("Auto-playing next:", queue[currentIndex]);
    source.src = songs/${queue[currentIndex]};
    player.load();
    player.play();
  }
});