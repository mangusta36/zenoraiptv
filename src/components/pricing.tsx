"use client";

import Link from "next/link";
import { useState } from "react";
import {
  BookOpen,
  Check,
  Clapperboard,
  Headphones,
  ListVideo,
  Monitor,
  Server,
  Sparkles,
  Tv,
} from "lucide-react";
import {
  connectionOptions,
  durations,
  formatPrice,
  priceFor,
  type Connections,
} from "@/config/pricing";
import { heroPromotion, isAnnualBonusEligible } from "@/config/promotions";
import { pricingWhatsAppUrl } from "@/config/contact";

export function Pricing({
  showAnnualOffer = true,
  detailed = false,
}: {
  showAnnualOffer?: boolean;
  detailed?: boolean;
}) {
  const [connections, setConnections] = useState<Connections>(1);
  const selectedLabel = `${connections} simultaneous connection${connections > 1 ? "s" : ""}`;
  const planBenefits = [
    "Live channel categories where available",
    "Movie and series categories where available",
    "Picture quality depends on the content, player, device, and connection",
    `${connections} simultaneous stream${connections > 1 ? "s" : ""} in this plan`,
    "Smart TV and streaming-device guidance",
    "Fire TV and Android TV setup guides",
    "Mobile and desktop setup paths",
    "Device compatibility checks",
    "M3U, Xtream Codes, and portal setup concepts",
    "Setup guidance through the verified support route",
    "Troubleshooting resources",
    "Renewal assistance for existing customers",
  ];

  return (
    <>
      <section
        className={`pricing-selector${detailed ? " pricing-selector-detailed" : ""}`}
        aria-labelledby="connection-selector-title"
      >
        {detailed && (
          <div className="pricing-selector-copy">
            <span className="eyebrow">Step 1</span>
            <h3 id="connection-selector-title">
              How many devices will need a stream?
            </h3>
            <p>
              A connection is one simultaneous stream, not simply a device you
              own. Choose the allowance that matches your household’s concurrent
              viewing.
            </p>
          </div>
        )}
        {!detailed && (
          <span className="sr-only" id="connection-selector-title">
            Choose simultaneous connections
          </span>
        )}
        <div
          className="pricing-controls"
          role="group"
          aria-labelledby="connection-selector-title"
        >
          {connectionOptions.map((option) => (
            <button
              key={option}
              className={`tab ${option === connections ? "active" : ""}`}
              type="button"
              aria-pressed={option === connections}
              onClick={() => setConnections(option)}
            >
              {option} {option === 1 ? "Device" : "Devices"}
            </button>
          ))}
        </div>
        {detailed && (
          <p className="pricing-selection-status" aria-live="polite">
            Showing every duration with <strong>{selectedLabel}</strong>.
          </p>
        )}
      </section>
      <div className={`grid prices${detailed ? " pricing-plan-grid" : ""}`}>
        {durations.map((duration) => {
          const hasAnnualBonus = isAnnualBonusEligible(duration.id, connections);
          const planName = hasAnnualBonus ? heroPromotion.title : duration.label;
          return (
            <article
              key={duration.id}
              className={`card price ${duration.id === "12" ? "popular" : ""}`}
            >
              <div className="price-labels">
                {duration.id === "12" && <span className="pill">Most popular</span>}
                {showAnnualOffer && hasAnnualBonus && (
                  <span className="pricing-annual-offer">
                    {heroPromotion.totalMonths} months total
                  </span>
                )}
              </div>
              <p className="price-kicker">
                {hasAnnualBonus
                  ? `${heroPromotion.paidMonths} months paid plan`
                  : `${duration.label} access`}
              </p>
              <h3>{planName}</h3>
              <div className="amount">
                ${formatPrice(priceFor(duration.id, connections))}
              </div>
              <p className="muted">
                USD · {connections} simultaneous stream
                {connections > 1 ? "s" : ""}
              </p>
              {detailed && (
                <p className="price-value">
                  {hasAnnualBonus
                    ? `${heroPromotion.paidMonths} paid months + ${heroPromotion.bonusMonths} free months = ${heroPromotion.totalMonths} months total.`
                    : "Choose the duration that fits your planning horizon."}
                </p>
              )}
              <ul
                className="price-inclusions"
                aria-label={`Included with ${planName}`}
              >
                {detailed ? (
                  <>
                    {hasAnnualBonus && (
                      <li>
                        <Check size={13} /> {heroPromotion.totalMonths} months
                        total: {heroPromotion.paidMonths} paid +{" "}
                        {heroPromotion.bonusMonths} free
                      </li>
                    )}
                    {planBenefits.map((benefit) => (
                      <li key={benefit}>
                        <Check size={13} /> {benefit}
                      </li>
                    ))}
                  </>
                ) : (
                  <>
                    <li>
                      <Check size={13} /> {connections} simultaneous stream
                      {connections > 1 ? "s" : ""}
                    </li>
                    <li>
                      <Check size={13} />{" "}
                      {hasAnnualBonus
                        ? `${heroPromotion.totalMonths} months total: ${heroPromotion.paidMonths} paid + ${heroPromotion.bonusMonths} free`
                        : `${duration.label} subscription duration`}
                    </li>
                  </>
                )}
              </ul>
              {!detailed && (
                <div
                  className="pricing-card-benefits"
                  aria-label="Service benefits included with every plan"
                >
                  <span>
                    <Tv aria-hidden="true" />
                    Live Channel Categories
                  </span>
                  <span>
                    <Clapperboard aria-hidden="true" />
                    Movie &amp; Series Categories
                  </span>
                  <span>
                    <Sparkles aria-hidden="true" />
                    Content-Dependent Picture Quality
                  </span>
                </div>
              )}
              <a
                className="btn primary"
                style={{ width: "100%" }}
                href={pricingWhatsAppUrl(duration.id, connections)}
                target="_blank"
                rel="noreferrer"
                aria-label={`Choose Plan: ${planName}, ${connections} ${connections === 1 ? "device" : "devices"} on WhatsApp`}
              >
                Choose Plan
              </a>
            </article>
          );
        })}
      </div>
      {detailed && (
        <section
          className="pricing-comparison"
          aria-labelledby="plan-comparison-title"
        >
          <div className="section-head">
            <div className="eyebrow">Plan comparison</div>
            <h3 id="plan-comparison-title">
              Every duration, with the same selected connection allowance.
            </h3>
            <p>
              Only billing duration, the configured total, and the annual bonus
              vary here.
            </p>
          </div>
          <div
            className="pricing-comparison-scroll"
            tabIndex={0}
            aria-label="Plan comparison table"
          >
            <table>
              <caption>
                Configured Zenora new-subscription options for {selectedLabel}.
              </caption>
              <thead>
                <tr>
                  <th scope="col">Paid plan</th>
                  <th scope="col">Configured total</th>
                  <th scope="col">Connections</th>
                  <th scope="col">Promotion</th>
                </tr>
              </thead>
              <tbody>
                {durations.map((duration) => {
                  const hasAnnualBonus = isAnnualBonusEligible(
                    duration.id,
                    connections,
                  );
                  return (
                    <tr key={duration.id}>
                      <th scope="row">{duration.label}</th>
                      <td>${formatPrice(priceFor(duration.id, connections))}</td>
                      <td>{connections} simultaneous</td>
                      <td>
                        {hasAnnualBonus
                          ? `${heroPromotion.bonusMonths} months free · ${heroPromotion.totalMonths} months total`
                          : "—"}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      )}
      <aside
        className="pricing-shared-benefits"
        aria-labelledby="pricing-benefits-title"
      >
        <div className="pricing-shared-intro">
          <span className="eyebrow">Included with every plan</span>
          <h2 id="pricing-benefits-title">
            Plan benefits for compatible devices and guided setup
          </h2>
          <p>
            Plan variables apply across the configured durations. Catalogue,
            picture quality, device, and connection conditions require separate
            confirmation.
          </p>
        </div>
        <div className="pricing-shared-list">
          <Link href="/channels" prefetch={false}>
            <Tv aria-hidden="true" />
            <span>
              <b>Live, Movie &amp; Series Categories</b>
              <small>
                Confirm exact live, movie, and series availability before choosing a plan.
              </small>
            </span>
          </Link>
          <Link href="/blog/improve-streaming-quality" prefetch={false}>
            <Server aria-hidden="true" />
            <span>
              <b>Picture Quality Varies by Setup</b>
              <small>
                Resolution and playback depend on content, player, device, and
                connection conditions.
              </small>
            </span>
          </Link>
          <Link href="/devices" prefetch={false}>
            <Monitor aria-hidden="true" />
            <span>
              <b>Works With Supported Devices</b>
              <small>
                Review compatibility, then follow the appropriate setup path.
              </small>
            </span>
          </Link>
          <Link href="/setup" prefetch={false}>
            <BookOpen aria-hidden="true" />
            <span>
              <b>Activation and setup guidance</b>
              <small>
                Confirm delivery timing through verified support, then follow
                the documented route for your device.
              </small>
            </span>
          </Link>
          <Link href="/renew" prefetch={false}>
            <Headphones aria-hidden="true" />
            <span>
              <b>Renewal assistance</b>
              <small>
                Existing customers can use the dedicated renewal guidance.
              </small>
            </span>
          </Link>
          <div className="pricing-resource-links">
            <Link href="/setup" prefetch={false}>
              <BookOpen aria-hidden="true" /> Setup guides
            </Link>
            <Link href="/blog?category=performance" prefetch={false}>
              <ListVideo aria-hidden="true" /> Troubleshooting resources
            </Link>
          </div>
        </div>
      </aside>
    </>
  );
}
