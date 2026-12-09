
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  X,
  ChevronLeft,
  ChevronRight,
  Play,
} from "lucide-react";
import "../styles/SelectedWork.css";

const categories = [
  {
    id: "advertisements",
    number: "01",
    title: "Advertisements",
    description: "Visual campaigns & promotional designs",
    cover: "/advertisements/mockup 1.png",
    images: [
      { title: "Advertisement 01", src: "/advertisements/AD3 (H).jpg" },
      { title: "Advertisement 02", src: "/advertisements/AD-4(H).jpg" },
      { title: "Advertisement 03", src: "/advertisements/AD-(2).jpg" },
      { title: "Advertisement 04", src: "/advertisements/AD-1(H)..jpg" },
      { title: "MAGGI Advertisement", src: "/advertisements/MAGGI.jpg" },
      { title: "Advertisement Mockup 01", src: "/advertisements/mockup 1.png" },
      { title: "Advertisement Mockup 02", src: "/advertisements/mockup 2.png" },
      { title: "Advertisement Mockup 03", src: "/advertisements/mockup 3.png" },
      { title: "Advertisement Mockup 04", src: "/advertisements/mockup 4.png" },
      { title: "Advertisement Mockup 05", src: "/advertisements/11655347.png" },
      { title: "Advertisement Mockup 06", src: "/advertisements/AD -5.png" },
    ],
  },
  {
    id: "movie",
    number: "02",
    title: "Movie Poster",
    description: "A cinematic poster concept",
    cover: "/movie/midnight-poster.png",
    images: [
      { title: "MIDNIGHT — Movie Poster", src: "/movie/midnight-poster.png" },
      { title: "MIDNIGHT — Movie Poster Mockup", src: "/movie/midnight-poster-mockup.png" },
    ],
  },
  {
    id: "website",
    number: "03",
    title: "Website UI",
    description: "Digital experiences & interface concepts",
    cover: "/website/mockup.png",
    images: [
      { title: "Website UI — Artboard 01", src: "/website/Artboard 1.png" },
      { title: "Website UI — Artboard 02", src: "/website/Artboard 2.png" },
      { title: "Website UI Mockup 01", src: "/website/mockup(1).png" },
      { title: "Website UI Mockup 02", src: "/website/mockup.png" },
    ],
  },
  {
    id: "invitations",
    number: "04",
    title: "Invitations",
    description: "Invitations & celebration stationery",
    cover: "/invitations/1.png",
    images: [
      { title: "Invitation Design 01", src: "/invitations/1.png" },
      { title: "Invitation Design 02", src: "/invitations/2.png" },
    ],
  },
  {
    id: "packaging",
    number: "05",
    title: "Packaging",
    description: "Packaging concepts & presentation",
    cover: "/packaging/MOCKUP.png",
    images: [
      { title: "Box Packaging 01", src: "/packaging/BOX PACKAGING (1).jpg" },
      { title: "Box Packaging 02", src: "/packaging/BOX PACKAGING 1.jpg" },
      {
        title: "Box Packaging Presentation",
        src: "/packaging/BOX PACKAGING SCREEN SHOT .png",
      },
      { title: "Packaging Mockup", src: "/packaging/MOCKUP.png" },
      { title: "Packaging Design", src: "/packaging/packaging-01.png" },
    ],
  },
  {
    id: "thumbnails",
    number: "06",
    title: "YouTube Thumbnails",
    description: "Digital content & thumbnail design",
    cover: "/thumbnails/ai youtube thumbnail.png",
    images: [
      { title: "YouTube Thumbnail 01", src: "/thumbnails/Ai youtube thumbnail  (1).png" },
      { title: "YouTube Thumbnail 02", src: "/thumbnails/ai youtube thumbnail.png" },
      { title: "YouTube Thumbnail 03", src: "/thumbnails/youtube thumbnail (1).png" },
      { title: "YouTube Thumbnail 04", src: "/thumbnails/youtube thumbnail(1).png" },
      { title: "YouTube Thumbnail 05", src: "/thumbnails/youtube thumbnail.png" },
    ],
  },
  {
    id: "illustrations",
    number: "07",
    title: "Illustrations",
    description: "Character art & digital illustrations",
    cover: "/illustrations/illustration image.jpg",
    images: [
      { title: "Illustration — Cat", src: "/illustrations/cat.jpg" },
      { title: "Illustration — Artwork 01", src: "/illustrations/illustration image.jpg" },
      { title: "Illustration — Character", src: "/illustrations/men.jpg" },
      { title: "Illustration — Monkey", src: "/illustrations/monkey.jpg" },
      { title: "Illustration — Panda", src: "/illustrations/panda.jpg" },
      { title: "Illustration — Phone", src: "/illustrations/phone-02.jpg" },
    ],
  },
  {
    id: "logo-animation",
    number: "08",
    title: "Logo Animation",
    description: "Motion design & animated identity",
    type: "video",
    cover: null,
    videoSrc: "/logo-animation/logo-animation.mp4",
  },
];

function SelectedWork() {
  const [activeCategory, setActiveCategory] = useState(null);
  const [activeImageIndex, setActiveImageIndex] = useState(null);

  const closeCategory = () => {
    setActiveImageIndex(null);
    setActiveCategory(null);
  };

  const closePreview = () => setActiveImageIndex(null);

  const showPreviousImage = () => {
    setActiveImageIndex((current) =>
      current === 0 ? activeCategory.images.length - 1 : current - 1
    );
  };

  const showNextImage = () => {
    setActiveImageIndex((current) =>
      current === activeCategory.images.length - 1 ? 0 : current + 1
    );
  };

  useEffect(() => {
    if (!activeCategory) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        if (activeImageIndex !== null) closePreview();
        else closeCategory();
      }

      if (activeImageIndex !== null && event.key === "ArrowLeft") {
        showPreviousImage();
      }

      if (activeImageIndex !== null && event.key === "ArrowRight") {
        showNextImage();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [activeCategory, activeImageIndex]);

  useEffect(() => {
    document.body.style.overflow = activeCategory ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [activeCategory]);

  return (
    <section className="work-section" id="work">
      <div className="work-heading">
        <div>
          <p className="section-label">01 / SELECTED WORK</p>
          <h2 className="section-title">
            A collection of <em>ideas.</em>
          </h2>
        </div>

        <p className="work-intro">
          A selection of creative explorations across graphic design,
          digital experiences and visual communication.
        </p>
      </div>

      <div className="category-grid">
        {categories.map((category) => (
          <button
            type="button"
            className="category-card"
            key={category.id}
            onClick={() => setActiveCategory(category)}
            aria-label={`Explore ${category.title}`}
          >
            <div className="category-image-wrap">
              {category.type === "video" ? (
                <div className="video-category-cover">
                  <span className="video-cover-mark">HK.</span>
                  <span className="video-cover-play">
                    <Play size={24} fill="currentColor" />
                  </span>
                  <span className="video-cover-caption">MOTION STUDY / 001</span>
                </div>
              ) : (
                <img
                  src={category.cover}
                  alt={`${category.title} category cover`}
                  className="category-cover"
                  loading="lazy"
                />
              )}

              <span className="category-open-icon">
                <ArrowUpRight size={22} />
              </span>
            </div>

            <div className="category-card-info">
              <div>
                <span className="category-number">{category.number}</span>
                <h3>{category.title}</h3>
                <p>{category.description}</p>
              </div>

              <span className="category-count">
                {category.type === "video" ? "01 VIDEO" : `${String(category.images.length).padStart(2, "0")} WORKS`}
              </span>
            </div>
          </button>
        ))}
      </div>

      {activeCategory && (
        <div
          className="category-overlay"
          role="dialog"
          aria-modal="true"
          aria-label={`${activeCategory.title} gallery`}
          onClick={closeCategory}
        >
          <div
            className="category-overlay-content"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="overlay-header">
              <button type="button" className="overlay-back" onClick={closeCategory}>
                <ArrowLeft size={17} />
                <span>BACK TO PORTFOLIO</span>
              </button>

              <button
                type="button"
                className="overlay-close"
                onClick={closeCategory}
                aria-label="Close category gallery"
              >
                <X size={22} />
              </button>
            </div>

            <div className="overlay-title">
              <p className="section-label">
                CATEGORY / {activeCategory.number}
              </p>
              <h2>{activeCategory.title}<span>.</span></h2>
              <p>{activeCategory.description}</p>
              <span className="overlay-total">
                {activeCategory.type === "video"
                  ? "01 VIDEO"
                  : `${String(activeCategory.images.length).padStart(2, "0")} PROJECTS`}
              </span>
            </div>

            {activeCategory.type === "video" ? (
              <div className="logo-video-container">
                <video
                  className="logo-animation-video"
                  controls
                  playsInline
                  preload="metadata"
                >
                  <source src={activeCategory.videoSrc} type="video/mp4" />
                  Your browser does not support the video element.
                </video>
                <p className="video-caption">Logo Animation — Motion Design</p>
              </div>
            ) : (
              <div className="overlay-gallery">
                {activeCategory.images.map((item, index) => (
                  <button
                    type="button"
                    className="gallery-image-card"
                    key={item.src}
                    onClick={() => setActiveImageIndex(index)}
                    aria-label={`View ${item.title}`}
                  >
                    <div className="gallery-image-wrap">
                      <img src={item.src} alt={item.title} loading="lazy" />
                      <span className="gallery-view-icon">
                        <ArrowUpRight size={19} />
                      </span>
                    </div>
                    <span className="gallery-image-title">{item.title}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {activeImageIndex !== null && activeCategory.images && (
            <div
              className="image-preview-overlay"
              onClick={closePreview}
              role="dialog"
              aria-modal="true"
              aria-label="Artwork preview"
            >
              <button
                type="button"
                className="preview-close"
                onClick={closePreview}
                aria-label="Close image preview"
              >
                <X size={24} />
              </button>

              <button
                type="button"
                className="preview-arrow preview-previous"
                onClick={(event) => {
                  event.stopPropagation();
                  showPreviousImage();
                }}
                aria-label="Previous artwork"
              >
                <ChevronLeft size={25} />
              </button>

              <div
                className="preview-content"
                onClick={(event) => event.stopPropagation()}
              >
                <img
                  src={activeCategory.images[activeImageIndex].src}
                  alt={activeCategory.images[activeImageIndex].title}
                />
                <p>
                  {activeCategory.images[activeImageIndex].title}
                  <span>
                    {String(activeImageIndex + 1).padStart(2, "0")} /{" "}
                    {String(activeCategory.images.length).padStart(2, "0")}
                  </span>
                </p>
              </div>

              <button
                type="button"
                className="preview-arrow preview-next"
                onClick={(event) => {
                  event.stopPropagation();
                  showNextImage();
                }}
                aria-label="Next artwork"
              >
                <ChevronRight size={25} />
              </button>
            </div>
          )}
        </div>
      )}
    </section>
  );
}

export default SelectedWork;
