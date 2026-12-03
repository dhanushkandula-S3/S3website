import './Sol.css';

const Sol = () => {
    const processSteps = [
  {
    title: "Sense",
    description: "We capture the signals that matter: every order, booking, delivery, payment and visit.",
  },
  {
    title: "Understand",
    description: "Our models turn those signals into insight: what people need, where the friction is, what comes next.",
  },
  {
    title: "Act",
    description: "The solution responds on its own: it matches, schedules, routes, prices and alerts in real time.",
  },
  {
    title: "Improve",
    description: "Every outcome feeds back in, so the solution is sharper tomorrow than it is today.",
  },
];

            const abilities = [
        {
            title: "Predict",
            description: "Reads patterns in demand, behaviour and seasons before they happen.",
            highlight: "The right thing is ready before they ask.",
        },
        {
            title: "Personalise",
            description: "Learns each person's needs and preferences over time.",
            highlight: "Every experience feels made for them.",
        },
        {
            title: "Automate",
            description: "Runs the routine—scheduling, matching, billing, follow-ups—without manual effort.",
            highlight: "Things just happen, quickly and correctly.",
        },
        {
            title: "Optimise",
            description: "Finds the best route, price, stock level or allocation in real time.",
            highlight: "Less waiting, less waste, fairer value.",
        },
        {
            title: "Protect",
            description: "Spots fraud, risk and anomalies the moment they appear.",
            highlight: "Trust in every transaction and every visit.",
        },
        ];
    return (
        <div className="sol">
            <h1 className="h1s">We don't add AI to industries.<br/>We rebuild them around it.</h1>
            <p><small>From the farm to the front door, from a family's savings to a city's services <br/> S3 Datacom brings intelligence into the everyday systems people depend on, so they work faster, fairer and smarter.</small></p>
            <strong>Intelligence inside every solution</strong>
            <div className="grid">
                <h3 className="h3s">Five things our AI does - in every industry we touch.</h3>
                <p className="aside">Every S3 solution carries the same intelligent core. Whatever the sector, it gives each solution five abilities that conventional systems simply don't have.</p>
            </div>
            <div className="ability-grid">
                        {abilities.map((ability, index) => (
                    <article className="ability-card" key={ability.title}>
                    <span className="ability-number">
                        ◇ {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3>{ability.title}</h3>
                    <p>{ability.description}</p>
                    <em>{ability.highlight}</em>
                    </article>
                ))}
                </div>
            <h3 className="h3s">Not a feature. A loop that never stops learning.</h3>
            <div className="ability-grid">
            {processSteps.map((step, index) => (
                <article className="ability-card" key={step.title}>
                <span className="ability-number">
                    ◇ {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
                </article>
            ))}
            </div>

        </div>
        )
    }
    export default Sol;