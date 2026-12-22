
import React from "react";
import "./Gallery.css";

const Gallery = () => {

  const galleryImages = [
    "/img/imgi_18_gallery.webp",
    "/img/imgi_19_gallery.webp",
    "/img/imgi_20_gallery.webp",
    "/img/imgi_21_gallery.webp",
    "/img/imgi_22_gallery.webp",
    "/img/imgi_23_gallery.webp",
    "/img/imgi_24_gallery.webp",
    "/img/imgi_25_gallery.webp",
  ];

  return (
    <section className="gallery-section">

      {/* Gallery Heading */}
      <div className="gallery-heading">
        <h2 class="text-xl font-semibold">Share your setup with</h2>
        <h1 class="font-extrabold text-4xl">#FuniroFurniture</h1>
      </div>

      {/* Gallery Images */}
      <div className="gallery-grid">

        {galleryImages.map((image, index) => (
          <div className={`gallery-item gallery-item-${index + 1}`} key={image}>
            <img
              src={image}
              alt={`Furniro furniture gallery ${index + 1}`}
              loading="lazy"
            />
          </div>
        ))}

      </div>

    </section>
  );
};

export default Gallery;
