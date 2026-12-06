
import { useState } from "react";
import { ArrowUpRight, X, ChevronLeft, ChevronRight } from "lucide-react";
import { linkedinPosts } from "../data/linkedinPosts";

function LinkedInPosts() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const [activeImages, setActiveImages] = useState<string[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  function openGallery(images: string[], index: number) {
    setActiveImages(images);
    setActiveIndex(index);
    setSelectedImage(images[index]);
  }

  function changeImage(direction: number) {
    const nextIndex =
      (activeIndex + direction + activeImages.length) %
      activeImages.length;

    setActiveIndex(nextIndex);
    setSelectedImage(activeImages[nextIndex]);
  }

  return (
    <>
      <section className="linkedin-posts-section" id="linkedin-posts">
        <div className="section-heading">
          <div>
            <span className="section-eyebrow">
              MY LEARNING IN PUBLIC
            </span>

            <h2>AI Automation Journey</h2>

            <p>
              Documenting my progress through practical learning,
              experiments, and projects in AI automation.
            </p>
          </div>

          <span className="posts-count">
            {linkedinPosts.length} DAYS
          </span>
        </div>

        <div className="linkedin-posts-grid">
          {linkedinPosts.map((post) => (
            <article className="linkedin-post-card" key={post.id}>
              <div className="post-gallery">
                {post.images.map((image, index) => (
                  <button
                    className="post-thumbnail"
                    key={image}
                    onClick={() => openGallery(post.images, index)}
                    aria-label={`View ${post.day} screenshot ${index + 1}`}
                  >
                    <img
                      src={image}
                      alt={`${post.day} screenshot ${index + 1}`}
                      loading="lazy"
                    />
                  </button>
                ))}
              </div>

              <div className="linkedin-post-content">
                <span className="linkedin-post-day">
                  {post.day}
                </span>

                <h3>{post.title}</h3>

                <p>{post.description}</p>

                <div className="post-footer">
                  <span>
                    {post.images.length} screenshots
                  </span>

                  {post.postUrl && (
                    <a
                      href={post.postUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Original LinkedIn post
                      <ArrowUpRight size={15} />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {selectedImage && (
        <div
          className="image-lightbox"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="lightbox-close"
            onClick={() => setSelectedImage(null)}
            aria-label="Close image viewer"
          >
            <X size={24} />
          </button>

          {activeImages.length > 1 && (
            <button
              className="lightbox-arrow lightbox-previous"
              onClick={(event) => {
                event.stopPropagation();
                changeImage(-1);
              }}
              aria-label="Previous image"
            >
              <ChevronLeft size={28} />
            </button>
          )}

          <img
            src={selectedImage}
            alt="LinkedIn post screenshot enlarged"
            className="lightbox-image"
            onClick={(event) => event.stopPropagation()}
          />

          {activeImages.length > 1 && (
            <button
              className="lightbox-arrow lightbox-next"
              onClick={(event) => {
                event.stopPropagation();
                changeImage(1);
              }}
              aria-label="Next image"
            >
              <ChevronRight size={28} />
            </button>
          )}

          <span className="lightbox-counter">
            {activeIndex + 1} / {activeImages.length}
          </span>
        </div>
      )}
    </>
  );
}

export default LinkedInPosts;
