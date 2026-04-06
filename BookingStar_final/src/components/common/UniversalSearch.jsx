import { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import { useNavigate } from "react-router-dom";
import { movies } from "../../data/movies";
import { hotels } from "../../data/hotels";
import { restaurants } from "../../data/restaurants";
import { events } from "../../data/events";

const buildIndex = () => [
  ...movies.map((m) => ({
    type: "movie",
    icon: "🎬",
    label: m.title,
    sub: m.genre,
    link: `/movies/${m.id}`,
  })),
  ...hotels.map((h) => ({
    type: "hotel",
    icon: "🏨",
    label: h.name,
    sub: h.tagline,
    link: `/hotels/${h.id}`,
  })),
  ...restaurants.map((r) => ({
    type: "restaurant",
    icon: "🍽",
    label: r.name,
    sub: r.cuisine,
    link: `/restaurants/${r.id}`,
  })),
  ...events.map((e) => ({
    type: "event",
    icon: e.category === "sports" ? "⚽" : "🎵",
    label: e.title,
    sub: e.subtitle + " · " + e.venue,
    link: `/events/${e.id}`,
  })),
];
const ALL = buildIndex();

const TYPE_COLOR = {
  movie: "#7C3AED",
  hotel: "#B5892A",
  restaurant: "#C2440E",
  event: "#4F46E5",
};
const TYPE_LABEL = {
  movie: "Кино",
  hotel: "Отель",
  restaurant: "Ресторан",
  event: "Событие",
};

const UniversalSearch = ({ autoFocus = false, onNavigate }) => {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [hi, setHi] = useState(-1);
  const [dropdownStyle, setDropdownStyle] = useState({});
  const navigate = useNavigate();
  const wrapRef  = useRef(null);
  const inputRef = useRef(null);

  const results =
    query.trim().length < 2
      ? []
      : ALL.filter(
          (item) =>
            item.label.toLowerCase().includes(query.toLowerCase()) ||
            item.sub.toLowerCase().includes(query.toLowerCase()),
        ).slice(0, 8);

  const updateDropdownPos = () => {
    if (!wrapRef.current) return;
    const rect = wrapRef.current.getBoundingClientRect();
    setDropdownStyle({
      position: "fixed",
      top:      rect.bottom + 4,
      left:     rect.left,
      width:    rect.width,
      zIndex:   9999,
    });
  };

  useEffect(() => {
    if (autoFocus) {
      setTimeout(() => inputRef.current?.focus(), 80);
      setOpen(true);
    }
  }, [autoFocus]);

  useEffect(() => {
    if (open) updateDropdownPos();
  }, [open, query]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      const portal = document.getElementById("usearch-dropdown-portal");
      if (
        wrapRef.current &&
        !wrapRef.current.contains(e.target) &&
        !(portal && portal.contains(e.target))
      ) {
        setOpen(false);
      }
    };
    const handleScroll = () => { if (open) updateDropdownPos(); };
    const handleResize = () => { if (open) updateDropdownPos(); };

    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("scroll", handleScroll, true);
    window.addEventListener("resize", handleResize);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("scroll", handleScroll, true);
      window.removeEventListener("resize", handleResize);
    };
  }, [open]);

  const go = (link) => {
    setQuery("");
    setOpen(false);
    navigate(link);
    onNavigate?.();
  };

  const handleKey = (e) => {
    if (!open || results.length === 0) return;
    if (e.key === "ArrowDown") { e.preventDefault(); setHi((h) => (h + 1) % results.length); }
    if (e.key === "ArrowUp")   { e.preventDefault(); setHi((h) => (h - 1 + results.length) % results.length); }
    if (e.key === "Enter" && hi >= 0) go(results[hi].link);
    if (e.key === "Escape") setOpen(false);
  };

  const showDropdown = open && query.length >= 2;

  return (
    <div ref={wrapRef} className="usearch">
      <div className="usearch__wrap">
        <svg className="usearch__icon" width="16" height="16" viewBox="0 0 24 24"
          fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.35-4.35" />
        </svg>
        <input
          ref={inputRef}
          className="usearch__input"
          value={query}
          placeholder="Фильм, отель, ресторан или событие..."
          onChange={(e) => { setQuery(e.target.value); setOpen(true); setHi(-1); }}
          onFocus={() => setOpen(true)}
          onKeyDown={handleKey}
          autoComplete="off"
          spellCheck={false}
        />
        {query && (
          <button className="usearch__clear" onClick={() => { setQuery(""); inputRef.current?.focus(); }}>
            ✕
          </button>
        )}
      </div>

      {showDropdown && createPortal(
        <div id="usearch-dropdown-portal" style={dropdownStyle} className="usearch__dropdown">
          {results.length === 0 ? (
            <div className="usearch__empty">Ничего не найдено по «{query}»</div>
          ) : (
            results.map((item, i) => (
              <button
                key={i}
                className={`usearch__item ${i === hi ? "usearch__item--hi" : ""}`}
                onClick={() => go(item.link)}
                onMouseEnter={() => setHi(i)}
              >
                <span className="usearch__item-icon">{item.icon}</span>
                <span className="usearch__item-text">
                  <span className="usearch__item-name">{item.label}</span>
                  <span className="usearch__item-sub">{item.sub}</span>
                </span>
                <span
                  className="usearch__item-tag"
                  style={{ background: TYPE_COLOR[item.type] + "20", color: TYPE_COLOR[item.type] }}
                >
                  {TYPE_LABEL[item.type]}
                </span>
              </button>
            ))
          )}
        </div>,
        document.body
      )}
    </div>
  );
};

export default UniversalSearch;
