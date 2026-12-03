import "./What.css";

const What = () => (
  <>
    <main className="what">
      <div>
        <h1 className="h1">What we build</h1>
        <p className="p1">
          TECHNOLOGY THAT BRINGS
          <br />
          PEOPLE AND BUSINESS CLOSER.
        </p>
      </div>

      <div className="container">
        <article className="card">
          <strong>EVERYDAY LIFE, SIMPLIFIED</strong>
          <br />
          <small>
            AI-native applications that take the friction out of what people do
            every day: finding, comparing, deciding and getting things done in
            fewer steps.
          </small>
          <br />
          <button type="button">Intent-aware search</button>
          <button type="button">Personalized</button>
          <button type="button">Mobile first</button>
        </article>

        <article className="card">
          <strong>Vendors, empowered</strong>
          <br />
          <small>
            A digital front door for independent businesses, with intelligent
            tools that give a neighbourhood shop the reach, insight and
            automation large enterprises take for granted.
          </small>
          <br />
          <button type="button">Digital storefronts</button>
          <button type="button">AI assistants</button>
          <button type="button">Demand insight</button>
        </article>

        <article className="card">
          <strong>Communities, connected</strong>
          <br />
          <small>
            Platforms that close the gap between citizens, consumers and the
            local businesses around them, built on verified identities and
            earned trust.
          </small>
          <br />
          <button type="button">Trusted networks</button>
          <button type="button">Verified participants</button>
          <button type="button">Local discovery</button>
        </article>

        <article className="card">
          <strong>Commerce, reimagined</strong>
          <br />
          <small>
            Marketplaces for high-trust sectors, where the right match between a
            buyer and a seller, or a person and an opportunity, changes
            everything.
          </small>
          <br />
          <button type="button">Intelligent matching</button>
          <button type="button">Secured transactions</button>
          <button type="button">Verified listings</button>
        </article>

        <article className="card">
          <strong>AI in every layer</strong>
          <br />
          <small>
            Every product is designed AI-first: understanding what people mean,
            recommending what fits, automating the routine and flagging what
            looks wrong.
          </small>
          <br />
          <button type="button">Recommendation</button>
          <button type="button">Natural language</button>
          <button type="button">Fraud aware</button>
        </article>

        <article className="card">
          <strong>Built for India&apos;s scale</strong>
          <br />
          <small>
            Engineered in Hyderabad for a country of many cities, languages and
            devices, with security and scale designed in from the first line of
            code.
          </small>
          <br />
          <button type="button">Cloud native</button>
          <button type="button">Secure by design</button>
          <button type="button">Built to scale</button>
        </article>
      </div>
    </main>

    <aside>
      <p>
        S3 Datacom Solutions builds its own AI-driven applications that simplify
        everyday life for citizens and give independent businesses the digital
        strength once reserved for large enterprises. Each product narrows the
        gap between communities, consumers and the establishments that serve
        them.
      </p>
    </aside>
  </>
);

export default What;