import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Icon from './Icons';
import './Gallery.css';

// Editorial image gallery strip + smooth sliding lightbox modal (keyboard, buttons, and mobile swipe).
export default function Gallery({ items = [], title = 'Gallery', previewCount = 2 }) {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const [closing, setClosing] = useState(false);
  const closeBtnRef = useRef(null);
  const lastFocusRef = useRef(null);
  const touchStartX = useRef(null);
  const touchStartY = useRef(null);

  const count = items.length;
  const previews = items.slice(0, previewCount);
  const resolveSrc = (src) => `${import.meta.env.BASE_URL}${src}`;

  const openAt = (i = 0) => {
    lastFocusRef.current = document.activeElement;
    setIndex(i);
    setClosing(false);
    setOpen(true);
  };

  const close = useCallback(() => {
    setClosing(true);
    window.setTimeout(() => {
      setOpen(false);
      setClosing(false);
      if (lastFocusRef.current && typeof lastFocusRef.current.focus === 'function') {
        lastFocusRef.current.focus();
      }
    }, 200);
  }, []);

  const prev = useCallback(() => {
    setIndex((i) => (i - 1 + count) % count);
  }, [count]);

  const next = useCallback(() => {
    setIndex((i) => (i + 1) % count);
  }, [count]);

  useEffect(() => {
    if (!open) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKey = (e) => {
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowLeft') prev();
      else if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, close, prev, next]);

  if (!count) return null;

  const onTouchStart = (e) => {
    if (e.touches.length !== 1) return;
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const onTouchEnd = (e) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    const dy = e.changedTouches[0].clientY - touchStartY.current;
    touchStartX.current = null;
    touchStartY.current = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx < 0) next();
      else prev();
    }
  };

  const current = items[index] || items[0];

  return (
    <div className="gallery">
      <div className="gallery__bar">
        <button type="button" className="btn btn--outline btn--sm gallery__open-btn" onClick={() => openAt(0)}>
          <Icon name="images" size={14} />
          Open gallery ({count})
        </button>
      </div>

      <div className={`gallery__strip gallery__strip--${Math.min(previews.length, 3)}`}>
        {previews.map((item, i) => {
          const src = resolveSrc(item.src);
          return (
            <figure key={item.src} className="gallery__card">
              <button
                type="button"
                className="gallery__thumb"
                onClick={() => openAt(i)}
                aria-label={`Open ${item.caption} in gallery (${i + 1} of ${count})`}
              >
                <img src={src} alt={item.alt} loading="lazy" />
              </button>
              <figcaption className="gallery__cap">
                <span className="eyebrow">{item.caption}</span>
              </figcaption>
            </figure>
          );
        })}
      </div>

      {open &&
        createPortal(
          <div
            className={`gallery-modal${closing ? ' is-closing' : ''}`}
            role="dialog"
            aria-modal="true"
            aria-label={`${title} (${index + 1} of ${count})`}
            onClick={(e) => {
              if (e.target === e.currentTarget) close();
            }}
          >
            <div className="gallery-modal__head">
              <div className="gallery-modal__meta">
                <span className="eyebrow gallery-modal__title">{title}</span>
                <span className="gallery-modal__count tabular">
                  {index + 1} / {count}
                </span>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                className="gallery-modal__close"
                onClick={close}
                aria-label="Close gallery"
              >
                <Icon name="close" size={18} />
              </button>
            </div>

            <div className="gallery-modal__stage" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
              {count > 1 && (
                <button
                  type="button"
                  className="gallery-modal__nav gallery-modal__nav--prev"
                  onClick={prev}
                  aria-label="Previous image"
                >
                  <Icon name="chevronLeft" size={22} />
                </button>
              )}

              <div className="gallery-modal__viewport">
                <div
                  className="gallery-modal__track"
                  style={{ transform: `translate3d(-${index * 100}%, 0, 0)` }}
                >
                  {items.map((item) => (
                    <div key={item.src} className="gallery-modal__slide">
                      <img src={resolveSrc(item.src)} alt={item.alt} draggable={false} />
                    </div>
                  ))}
                </div>
              </div>

              {count > 1 && (
                <button
                  type="button"
                  className="gallery-modal__nav gallery-modal__nav--next"
                  onClick={next}
                  aria-label="Next image"
                >
                  <Icon name="chevronRight" size={22} />
                </button>
              )}
            </div>

            <div className="gallery-modal__foot">
              <p className="gallery-modal__caption">{current.caption}</p>

              {count > 1 && (
                <div className="gallery-modal__mobile-nav">
                  <button type="button" className="gallery-modal__mbtn" onClick={prev} aria-label="Previous image">
                    <Icon name="chevronLeft" size={18} />
                    <span>Prev</span>
                  </button>
                  <span className="gallery-modal__mcount tabular">
                    {index + 1} / {count}
                  </span>
                  <button type="button" className="gallery-modal__mbtn" onClick={next} aria-label="Next image">
                    <span>Next</span>
                    <Icon name="chevronRight" size={18} />
                  </button>
                </div>
              )}

              {count > 1 && (
                <div className="gallery-modal__dots" role="tablist" aria-label="Select image">
                  {items.map((item, i) => (
                    <button
                      key={item.src}
                      type="button"
                      role="tab"
                      aria-selected={i === index}
                      aria-label={`Image ${i + 1}: ${item.caption}`}
                      className={`gallery-modal__thumb${i === index ? ' is-active' : ''}`}
                      onClick={() => setIndex(i)}
                    >
                      <img src={resolveSrc(item.src)} alt="" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}
