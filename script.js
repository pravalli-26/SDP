let artworks = [
  { 
      id: 1,
    title: "Landscape with Icarus",
    artist: "Pieter Bruegel",
    image: "https://i.pinimg.com/1200x/83/ed/be/83edbe2cc20f72850e5d2e7ba01b138f.jpg",
    price: "$1,650",
    history: "Renaissance scene where Icarus’s fall is almost hidden, highlighting everyday life’s indifference to mythic tragedy.",
    category: "renaissance",
    sales: 15

  },
  
  
  {
        id: 2,
    title: "Girl with Pearl Earring",
    artist: "Johannes Vermeer",
    image: "data:image/jpeg;base64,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",
    price: "$1,980",
    history: "1665 Dutch Golden Age portrait often called the 'Northern Mona Lisa', famous for its luminous skin tones and enigmatic gaze.",
    category: "baroque",
    sales: 8

  },
  
   {
  id: 5,
  title: "Mona Lisa",
  artist: "Leonardo da Vinci",
  image: "https://upload.wikimedia.org/wikipedia/commons/6/6a/Mona_Lisa.jpg",
  price: "Not for Sale",
  history: "A world-famous Renaissance portrait known for its mysterious smile, painted between 1503–1506."
}


  ,
  {
    id: 4,
    title: "The Scream",
    artist: "Edvard Munch",
    image: "https://upload.wikimedia.org/wikipedia/commons/f/f4/The_Scream.jpg",
    price: "$3,500",
    history: "Expressionist depiction of anxiety with a screaming figure and fiery sky."
  }
];


function saveArtworks() {
  localStorage.setItem('artworks', JSON.stringify(artworks));
}

function loadArtworks() {
  const saved = localStorage.getItem('artworks');
  if (saved) {
    artworks = JSON.parse(saved);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  loadArtworks();
});

function renderArtworks(containerSelector, filterFn = () => true) {
  const container = document.querySelector(containerSelector);
  if (!container) return;

  container.innerHTML = artworks
    .filter(filterFn)
    .map(art => `
      <div class="artwork-card" onclick="openTour(${art.id})">
        <div class="artwork-image">
          <img src="${art.image}" alt="${art.title}" loading="lazy">
        </div>
        <div class="artwork-info">
          <div class="artwork-title">${art.title}</div>
          <div style="color: var(--text-soft); margin-bottom: 0.5rem;">by ${art.artist}</div>
          <div style="font-size:1.25rem;font-weight:700;color:var(--accent);">${art.price}</div>
        </div>
      </div>
    `).join('');
}

function openTour(id) {
  const art = artworks.find(a => a.id === id);
  if (!art) return;
  localStorage.setItem('currentArtwork', JSON.stringify(art));
  window.location.href = 'tour.html';
}