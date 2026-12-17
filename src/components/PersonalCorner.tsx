"use client";

import Image from "next/image";
import { useState } from "react";
import { BookOpen, Feather, Gamepad2, Sparkles } from "lucide-react";
import { DiveCrew } from "./DiveCrew";
import { PixelArt } from "./PixelArt";
import {
  bookshelf,
  favoriteBooks,
  games,
  personal,
  currentVerse as verse,
} from "@/content/portfolio";

function DailyVerse() {
  return (
    <article className="verse-panel">
      <div className="personal-panel-heading">
        <Feather size={18} />
        <h3>A verse for today</h3>
      </div>
      <PixelArt kind="journal" className="poetry-journal" />
      <blockquote>{verse.text}</blockquote>
      <p className="verse-attribution">{verse.author}</p>
      <p className="verse-source">
        {verse.sourceUrl ? (
          <a href={verse.sourceUrl}>{verse.source}</a>
        ) : (
          verse.source
        )}
      </p>
    </article>
  );
}

export function PersonalCorner() {
  const [selected, setSelected] = useState(1);
  const [hovered, setHovered] = useState<number | null>(null);
  const current = bookshelf[hovered ?? selected];
  return (
    <section
      id="personal"
      className="personal-section section-wrap"
      aria-labelledby="personal-title"
    >
      <div className="section-heading">
        <div>
          <p className="eyebrow">Away from the work</p>
          <h2 id="personal-title">
            A Little Corner
            <br />
            of <em>My World.</em>
          </h2>
        </div>
      </div>
      <div className="personal-grid">
        <article className="bookshelf-panel">
          <div className="personal-panel-heading">
            <BookOpen size={18} />
            <h3>The bookshelf</h3>
          </div>
          <div className="bookshelf" onMouseLeave={() => setHovered(null)}>
            {bookshelf.map((book, i) => (
              <div key={book.slot} className={`book-slot book-slot-${i}`}>
                <button
                  className={`book book-${i}`}
                  aria-label={`${book.slot}${book.title ? `: ${book.title}` : ""}`}
                  aria-pressed={selected === i}
                  aria-controls="book-description"
                  onClick={() => setSelected(i)}
                  onMouseEnter={() => setHovered(i)}
                  onFocus={() => {
                    setSelected(i);
                    setHovered(null);
                  }}
                >
                  {book.cover ? (
                    <Image
                      src={book.cover}
                      alt={book.title || book.slot}
                      fill
                      sizes="140px"
                    />
                  ) : (
                    <>
                      <span className="book-spine" />
                      <span className="book-cover-title">
                        {book.title || (
                          <PixelArt
                            kind={
                              i === 0 ? "flower" : i === 1 ? "shell" : "bubble"
                            }
                          />
                        )}
                      </span>
                    </>
                  )}
                  {i === 1 && <span className="book-ribbon" />}
                </button>
                <span className="book-label">{book.slot}</span>
              </div>
            ))}
          </div>
          <PixelArt kind="flower" className="bookshelf-flower" />
          <div
            id="book-description"
            className="book-description"
            aria-live="polite"
          >
            <p className="eyebrow">{current.slot}</p>
            {current.title && <h4>{current.title}</h4>}
            {current.author && <p>{current.author}</p>}
            {current.note && <p>{current.note}</p>}
          </div>
          <p className="sr-only">Hover, tap, or tab through the spines.</p>
          <section className="favorite-books" aria-labelledby="favorite-books-title">
            <h4 id="favorite-books-title" className="eyebrow">All-time favorites</h4>
            <ul>
              {favoriteBooks.map((book) => (
                <li key={book.title}>
                  <span className="favorite-book-spine" aria-hidden="true" />
                  <div>
                    <h5>{book.title}</h5>
                    <p>{book.author}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </article>
        <div className="personal-side">
          <DailyVerse />
          <article className="gaming-panel">
            <PixelArt kind="console" className="gaming-console" />
            <div className="personal-panel-heading">
              <Gamepad2 size={20} />
              <h3>A little play</h3>
            </div>
            {games
              .filter((game) => game.title)
              .map((game) => (
                <div className="game-entry" key={game.label}>
                  {game.artwork && (
                    <Image
                      src={game.artwork}
                      alt={game.title || game.label}
                      width={56}
                      height={56}
                    />
                  )}
                  <div>
                    <p className="eyebrow">{game.label}</p>
                    <p>{game.title}</p>
                    {game.note && <p className="game-note">{game.note}</p>}
                  </div>
                </div>
              ))}
            {(
              <a className="text-link aquarium-link" href="#aquarium">
                Take a little play break <span aria-hidden="true">↗</span>
              </a>
            )}
          </article>
        </div>
      </div>
      <DiveCrew />
      {personal.curiosity && (
        <aside className="curiosity">
          <Sparkles size={20} />
          <div>
            <p className="eyebrow">Currently curious about</p>
            <p>{personal.curiosity}</p>
          </div>
        </aside>
      )}
    </section>
  );
}
