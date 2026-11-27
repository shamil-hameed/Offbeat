const itineraries = [
  {
    id: "chandrakhani-pass",
    title: "Chandrakhani Pass Trek",
    meta: "Himachal Pradesh · 3 Days · Moderate",
    snippet: "A scenic high-altitude Himalayan trail connecting Naggar to Malana with panoramic views of Deo Tibba.",
    cover: "image/place1.jpg",
    about: "Chandrakhani Pass sits at 3,660 meters in the Kullu valley. Unlike crowded commercial treks, this route winds through quiet pine forests, open alpine meadows, and traditional mountain villages.",
    itineraryImg: "image/place1-itinerary.jpg",
    pdfLink: "https://google.com",
    mapImg: "image/place1-map.jpg",
    mapLink: “https://maps.app.goo.gl/g73jSRXia6NtEQ3B7?g_st=i",
    gallery: [
      "image/place1-1.jpg",
      "image/place1-2.jpg"
    ]
  },
  {
    id: "munnar-mist-trails",
    title: "Munnar Hidden Tea Trails",
    meta: "Kerala · 2 Days · Easy",
    snippet: "Quiet sunrise ridge walks, spice estates, and lesser-known viewpoints away from the main town rush.",
    cover: "image/place2.jpg",
    about: "Explore the eastern slopes of Munnar around Suryanelli and Kolukkumalai. Wake up above a sea of clouds and walk through historic high-altitude tea plantations.",
    itineraryImg: "image/place2-itinerary.jpg",
    pdfLink: "https://google.com",
    mapImg: "image/place2-map.jpg",
    mapLink: "https://goo.gl",
    gallery: [
      "image/place2-1.jpg",
      "image/place2-2.jpg"
    ]
  }
];

// Render 2-column grid on index.html
const listContainer = document.getElementById("itinerary-list");
if (listContainer) {
  listContainer.innerHTML = itineraries.map(item => `
    <a class="itinerary-card" href="post.html?id=${item.id}">
      <img src="${item.cover}" alt="${item.title}">
      <div class="itinerary-card-body">
        <h3 class="itinerary-card-title">${item.title}</h3>
        <p class="itinerary-card-desc">${item.snippet}</p>
      </div>
    </a>
  `).join("");
}

// Render single itinerary on post.html
const postContainer = document.getElementById("post-content");
if (postContainer) {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  const place = itineraries.find(item => item.id === id) || itineraries;

  document.title = `${place.title} - Offbeat Travel Places`;

  const galleryHtml = place.gallery.map(src => `<img src="${src}" alt="${place.title}">`).join("");

  postContainer.innerHTML = `
    <a class="back-link" href="index.html">&#8592; Back to all itineraries</a>
    <h1>${place.title}</h1>
    <div class="post-meta">${place.meta}</div>

    <div class="post-body">
      <img src="${place.cover}" alt="${place.title}">

      <h2>About this place</h2>
      <p>${place.about}</p>

      <h2>Route &amp; Itinerary</h2>
      <p>Click the itinerary sheet below to open or download the full PDF guide.</p>
      <a class="media-link-box" href="${place.pdfLink}" target="_blank" rel="noopener">
        <img src="${place.itineraryImg}" alt="${place.title} Itinerary">
      </a>

      <h2>Map &amp; Saved Locations</h2>
      <p>Click the map preview below to open all pinned spots directly in Google Maps.</p>
      <a class="media-link-box" href="${place.mapLink}" target="_blank" rel="noopener">
        <img src="${place.mapImg}" alt="${place.title} Map">
      </a>

      <h2>Photos</h2>
      <div class="photo-gallery">${galleryHtml}</div>
    </div>
  `;
}
