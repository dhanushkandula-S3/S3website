import { useState } from "react";
import "./Insights.css";

const insightItems = [
  {
    category: "Technology insight",
    readTime: "6 min",
    title: "Useful AI starts with strong foundations",
    description:
      "A practical framework for moving from an AI idea to an accountable production system.",
    date: "20 Sept 2026",
  },
  {
    category: "Technology insight",
    readTime: "5 min",
    title: "From automated tasks to connected operations",
    description:
      "Why isolated scripts create limited value and what changes when workflows share context.",
    date: "19 Sept 2026",
  },
  {
    category: "Project knowledge",
    readTime: "5 min",
    title: "Modernisation without unnecessary disruption",
    description:
      "A staged approach to improving legacy systems while protecting essential operations.",
    date: "18 Sept 2026",
  },
];

const Insights = () => {
  const [activeCategory, setActiveCategory] = useState("All insights");

  const visibleInsights =
    activeCategory === "All insights"
      ? insightItems
      : insightItems.filter((item) => item.category === activeCategory);

  return (
    <>
      <div className="insights">
        <p>Insights</p>
        <h1>Ideas for a simpler, smarter everyday.</h1>
        <p>
          Technology articles, practical product thinking and delivery guidance
          from the S3 team.
        </p>
      </div>

      <section className="latest">
        <strong>Latest signals</strong>
        <h1>Thinking in progress.</h1>

        <div className="insight-filters" role="group" aria-label="Insight categories">
          {["All insights", "Technology insight", "Project knowledge"].map(
            (category) => (
              <button
                key={category}
                type="button"
                className={`insight-filter ${
                  activeCategory === category ? "is-active" : ""
                }`}
                aria-pressed={activeCategory === category}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ),
          )}
        </div>

        <div className="insight-cards">
          {visibleInsights.map((item, index) => (
            <article className="insight-card" key={item.title}>
              <div className="insight-card-meta">
                <span>
                  {item.category.toUpperCase()} · {item.readTime.toUpperCase()}
                </span>
                <span>
                  {String(index + 1).padStart(2, "0")} /{" "}
                  {String(visibleInsights.length).padStart(2, "0")}
                </span>
              </div>
              <h2>{item.title}</h2>
              <p>{item.description}</p>
              <div className="insight-card-link">
                {item.date} · Read article <span aria-hidden="true">→</span>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
};

export default Insights;