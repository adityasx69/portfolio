import Reveal, { SectionLabel } from "./Reveal.jsx";

const GROUPS = [
  {
    number: "01",
    title: "LANGUAGES",
    items: ["Java · Python", "C · C++", "JavaScript · SQL", "HTML5 · CSS3"],
  },
  {
    number: "02",
    title: "FRONTEND",
    items: ["React.js · React Native", "Vite · Tailwind CSS", "Responsive UI design"],
  },
  {
    number: "03",
    title: "BACKEND & DATABASES",
    items: [
      "Spring Boot · Spring Security",
      "Spring Cloud Gateway · REST APIs",
      "JWT authentication · API design · FastAPI",
      "PostgreSQL · MongoDB · MySQL",
      "Database design · query optimization",
    ],
  },
  {
    number: "04",
    title: "ML & DATA",
    items: [
      "NumPy · Pandas",
      "Matplotlib · Seaborn",
      "Scikit-learn · XGBoost",
      "SHAP · PyTorch",
    ],
  },
  {
    number: "05",
    title: "CLOUD & TOOLS",
    items: [
      "Docker · AWS (CDK, ECS, ECR)",
      "GitHub Actions · Vercel · Appwrite",
      "Git · GitHub · Postman",
      "IntelliJ IDEA · VS Code",
      "Tableau · GeoPandas · Plotly",
    ],
  },
  {
    number: "06",
    title: "CORE CS",
    items: [
      "Data Structures and Algorithms",
      "OOPS · DBMS",
      "Operating Systems",
      "Computer Networks",
    ],
  },
];

export default function Skills() {
  return (
    <section id="technical-index" className="section-section skills-section" aria-labelledby="skills-title">
      <SectionLabel index="04" title="TECHNICAL INDEX" />

      <div className="skills-layout">
        <Reveal>
          <h2 id="skills-title" className="display-heading skills-heading">
            <span>TOOLS FOR</span>
            <span className="outline-text">MAKING<span className="accent-period">.</span></span>
          </h2>
        </Reveal>

        <div className="skill-groups">
          {GROUPS.map((group, index) => (
            <Reveal key={group.number} delay={index * 0.07}>
              <article className="skill-group">
                <div className="skill-group-top">
                  <span className="skill-number">{group.number}</span>
                  <h3>{group.title}</h3>
                </div>
                <ul>
                  {group.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
