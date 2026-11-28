"use client";

import { useState } from "react";
import { IconTile, type IconName } from "@/components/icons";

export function ContactForm({ trial = false }: { trial?: boolean }) {
  const [sent, setSent] = useState(false);
  return (
    <form
      className="card form"
      onSubmit={(event) => {
        event.preventDefault();
        setSent(true);
      }}
    >
      {sent ? (
        <div className="notice">
          This form is in demonstration mode. No message was sent; please
          configure a secure server-side contact integration before publishing.
        </div>
      ) : (
        <>
          <div className="field">
            <label>Full name</label>
            <input required placeholder="Your name" />
          </div>
          <div className="field">
            <label>Email</label>
            <input required type="email" placeholder="you@example.com" />
          </div>
          {trial && (
            <div className="field">
              <label>Device type</label>
              <select required>
                <option value="">Choose a device</option>
                <option>Smart TV</option>
                <option>Fire TV</option>
                <option>Android</option>
                <option>Other</option>
              </select>
            </div>
          )}
          {!trial && (
            <div className="field">
              <label>Subject</label>
              <input required placeholder="How can we help?" />
            </div>
          )}
          <div className="field">
            <label>Message</label>
            <textarea required placeholder="Tell us a little more" />
          </div>
          <button className="btn primary" type="submit">
            {trial ? "Request trial" : "Send message"}
          </button>
        </>
      )}
    </form>
  );
}

export function ChannelExplorer() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const data: [string, string, string, IconName][] = [
    ["Global Sports", "Sports", "International", "sports"],
    ["Metro News", "News", "United States", "global"],
    ["Cinema Select", "Movies", "International", "movies"],
    ["Family Loop", "Kids", "United Kingdom", "tv"],
    ["Sound City", "Music", "International", "streaming"],
    ["World Stories", "Documentaries", "France", "global"],
    ["Evening Mix", "Entertainment", "Canada", "streaming"],
    ["Europa Live", "International", "Germany", "global"],
  ];
  const shown = data.filter(
    (item) =>
      (category === "All" || item[1] === category) &&
      item.join(" ").toLowerCase().includes(query.toLowerCase()),
  );
  return (
    <>
      <div className="pricing-controls">
        <input
          aria-label="Search demo catalogue"
          style={{
            flex: "1",
            minWidth: 200,
            background: "#0c1422",
            border: "1px solid var(--line)",
            borderRadius: 12,
            color: "white",
            padding: 12,
          }}
          placeholder="Search demonstration catalogue"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        {[
          "All",
          "Sports",
          "News",
          "Movies",
          "Kids",
          "Music",
          "Documentaries",
          "Entertainment",
          "International",
        ].map((item) => (
          <button
            className={`tab ${item === category ? "active" : ""}`}
            key={item}
            type="button"
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
      </div>
      <div className="grid setup-grid">
        {shown.map((item) => (
          <article className="card device" key={item[0]}>
            <IconTile name={item[3]} />
            <span className="pill">Demonstration data</span>
            <h3>{item[0]}</h3>
            <p className="muted">
              {item[1]} · {item[2]}
            </p>
          </article>
        ))}
      </div>
      {!shown.length && (
        <div className="notice">
          No demonstration entries match those filters. Clear the search to
          explore the sample catalogue.
        </div>
      )}
    </>
  );
}
