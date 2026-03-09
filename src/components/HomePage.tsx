interface HomePageProps {
  onEnter: () => void;
}

export default function HomePage({ onEnter }: HomePageProps) {
  return (
    <div className="home-page">
      <div className="home-inner">
        <p className="home-org">Mueller Communications</p>
        <h1 className="home-title">AI Suitability Scorecard</h1>
        <h2 className="home-subtitle">What is this scoring for?</h2>
        <p className="home-body">
          The AI Suitability Scorecard is a strategic framework designed exclusively for Mueller
          Communications to evaluate internal workflows. It helps the team determine whether a task
          is a prime candidate for AI automation or if it requires the "high-touch" human expertise
          the firm is known for.
        </p>
        <p className="home-body">
          By auditing tasks across PR, Marketing, and Creative departments, the scorecard ensures that:
        </p>
        <ul className="home-list">
          <li><strong>Strategic Judgment</strong> remains prioritized for relationship-heavy work.</li>
          <li><strong>Efficiency</strong> is gained only where the risk to client reputation is low.</li>
          <li><strong>Quality Standards</strong> are maintained through rigorous "Suitability Factors" like measurability and human review.</li>
        </ul>
        <p className="home-note">
          <strong>Internal Use Only:</strong> This tool is tailored to Mueller's specific service
          offerings—from Media Relations to Crisis Communications—to ensure a consistent approach
          to emerging technology.
        </p>
        <button className="home-cta" onClick={onEnter}>
          Open Scorecard →
        </button>
      </div>
    </div>
  );
}
