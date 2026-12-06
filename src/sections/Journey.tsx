
import { useState } from "react";

import {
  BrainCircuit,
  ArrowUpRight,
  Workflow,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import { linkedinPosts } from "../data/linkedinPosts";

export default function Journey() {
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
      <section className="journey-section" id="journey">
        {/* JOURNEY INTRODUCTION */}

        <div className="section-heading">
          <div>
            <div className="section-eyebrow">
              <BrainCircuit size={16} />
              CONTINUOUS LEARNING
            </div>

            <h2>
              My AI Automation <span>Journey.</span>
            </h2>

            <p>
              Documenting my progress as I explore AI-powered
              workflows, application integrations and intelligent
              automation systems.
            </p>
          </div>

          <a
            href="https://www.linkedin.com/in/thineth-geevinda-2012b3354/"
            target="_blank"
            rel="noreferrer"
            className="all-projects-link"
          >
            Follow on LinkedIn
            <ArrowUpRight size={16} />
          </a>
        </div>

        {/* JOURNEY OVERVIEW */}

        <div className="journey-overview">
          <div className="journey-overview-icon">
            <Workflow size={23} />
          </div>

          <div>
            <span className="journey-overview-label">
              LEARNING IN PUBLIC
            </span>

            <h3>Building knowledge through practice.</h3>

            <p>
              Every milestone represents a concept explored,
              a practical exercise or an engineering skill developed.
            </p>
          </div>

          <div className="journey-active">
            <span />
            Ongoing
          </div>
        </div>

        {/* LINKEDIN POST COLLECTION */}

        <div className="journey-posts">
          <div className="journey-posts-heading">
            <div>
              <span className="section-eyebrow">
                MY LEARNING LOG
              </span>

              <h3>Documenting the Journey</h3>

              <p>
                A collection of my daily learning milestones,
                practical work and LinkedIn updates.
              </p>
            </div>

            <span className="posts-count">
              {linkedinPosts.length} DAYS
            </span>
          </div>

          <div className="linkedin-posts-grid">
            {[...linkedinPosts].reverse().map((post) => (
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
        </div>

        <div className="journey-footer">
          <span className="journey-footer-dot" />
          More learning milestones coming soon.
        </div>
      </section>

      {/* IMAGE VIEWER */}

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
