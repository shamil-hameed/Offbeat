const itineraries = [
  {
    id: "chandrakhani-pass",
    title: "Chandrakhani Pass Trek",
    meta: "Himachal Pradesh · 3 Days · Moderate",
    snippet: "A scenic high-altitude Himalayan trail connecting Naggar to Malana with panoramic views of Deo Tibba.",
    cover: "image/place1.JPG",
    about: "Chandrakhani Pass sits at 3,660 meters in the Kullu valley. Unlike crowded commercial treks, this route winds through quiet pine forests, open alpine meadows, and traditional mountain villages.",
    itineraryImg: "image/place1-itinerary.JPG",
    pdfLink: "https://google.com",
    mapImg: "image/place1-map.JPG",
    mapLink: "https://maps.app.goo.gl/g73jSRXia6NtEQ3B7?g_st=i",
    youtubeVideos: [
        {
            title: "Chandrakhani Pass Trek - Travel Guide",
            url: "https://youtu.be/-F53Kd8GLmQ?si=PPCfDGlfidgxt-BR",
            description: "A complete guide to the Chandrakhani Pass trekking route."
        },
        {
            title: "Chandrakhani Pass Trek Experience",
            url: "https://youtu.be/fosFzM2ekCA?si=2nV7fTTXBIjjU7uL",
            description: "Discover the beautiful mountain scenery and trekking experience."
        }
    ],
    products: [
    {
        name: "Trekking Backpack",
        description: "A spacious backpack for carrying all your trekking essentials.",
        image: "https://example.com/backpack.jpg",
        affiliateLink: "YOUR_AFFILIATE_LINK"
    },
    {
        name: "Trekking Shoes",
        description: "Comfortable and durable shoes for mountain trails.",
        image: "https://example.com/shoes.jpg",
        affiliateLink: "YOUR_AFFILIATE_LINK"
    },
    {
        name: "Rain Jacket",
        description: "Lightweight waterproof jacket for unexpected rain.",
        image: "https://example.com/jacket.jpg",
        affiliateLink: "YOUR_AFFILIATE_LINK"
    }
],
    gallery: [
      "image/place1-1.JPG",
      "image/place1-2.JPG"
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

function getYouTubeThumbnail(url) {
    try {
        const videoUrl = new URL(url);
        let videoId = videoUrl.searchParams.get("v");

        if (!videoId && videoUrl.hostname.includes("youtu.be")) {
            videoId = videoUrl.pathname.split("/")[1];
        }

        if (!videoId) {
            const match = videoUrl.pathname.match(
                /\/(shorts|embed|live)\/([^/?]+)/
            );
            if (match) videoId = match[2];
        }

        return videoId
            ? `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`
            : "";
    } catch {
        return "";
    }
}

// Render single itinerary on post.html
const postContainer = document.getElementById("post-content");
if (postContainer) {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  const place = itineraries.find(item => item.id === id);

if (!place) {
    postContainer.innerHTML = "<h2>Destination not found</h2>";
} else {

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
      <!-- YouTube Videos Section -->
${place.youtubeVideos && place.youtubeVideos.length ? `
    <section class="recommend-section youtube-section">

        <h2>Watch &amp; Learn</h2>

        <p>
            Explore these videos to learn more about
            this destination before your journey.
        </p>

        <div class="recommend-grid">

            ${place.youtubeVideos.map(video => `
                <a class="recommend-card youtube-card"
   href="${video.url}"
   target="_blank"
   rel="noopener noreferrer">

    <img
        class="youtube-thumbnail"
        src="${getYouTubeThumbnail(video.url)}"
        alt="${video.title}"
        loading="lazy"
    >

    <div class="recommend-info">

        <h3>${video.title}</h3>

        <p>${video.description || "Watch this video to explore the destination and learn more before your journey."}</p>

        <span class="youtube-watch">
            ▶ Watch on YouTube ↗
        </span>

    </div>

</a>
            `).join("")}

        </div>

    </section>
` : ""}


<!-- Recommended Products Section -->
${place.products && place.products.length ? `
    <section class="recommend-section products-section">

        <h2>Recommended Travel Products</h2>

        <p>
            Planning to visit this destination?
            Here are some useful products you may need
            for your journey.
        </p>

        <div class="recommend-grid">

            ${place.products && place.products.length ? `
    <section class="recommend-section products-section">

        <h2>Recommended Travel Products</h2>

        <p>
            Useful products to make your journey
            more comfortable and enjoyable.
        </p>

        <div class="recommend-grid">

            ${place.products.map(product => `
                <div class="recommend-card product-card">

                    <img
                        class="product-image"
                        src="${product.image}"
                        alt="${product.name}"
                        loading="lazy"
                    >

                    <div class="recommend-info">

                        <h3>${product.name}</h3>

                        <p>${product.description}</p>

                        <a class="product-button"
                           href="${product.affiliateLink}"
                           target="_blank"
                           rel="nofollow sponsored noopener noreferrer">
                            Check Product ↗
                        </a>

                    </div>

                </div>
            `).join("")}

        </div>

        <p class="affiliate-disclosure">
            Disclosure: Some links on this page are
            affiliate links. We may earn a small commission
            if you purchase through these links, at no
            additional cost to you.
        </p>

    </section>
` : ""}

        </div>

        <p class="affiliate-disclosure">
            Disclosure: Some links on this page are
            affiliate links. We may earn a small commission
            if you purchase through these links, at no
            additional cost to you.
        </p>

    </section>
` : ""}

      <h2>Photos</h2>
      <div class="photo-gallery">${galleryHtml}</div>
    </div>
  `;
}
}
