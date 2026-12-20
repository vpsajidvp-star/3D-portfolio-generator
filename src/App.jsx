
import { useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Float, OrbitControls, Stars } from "@react-three/drei";
import {
  Github,
  Linkedin,
  Mail,
  Download,
  Sparkles,
  Plus,
  Trash2,
  Eye,
  Code2,
  Briefcase,
  Palette,
  User,
  ExternalLink
} from "lucide-react";

function FloatingShape() {
  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <mesh>
        <icosahedronGeometry args={[1.5, 1]} />
        <meshStandardMaterial
          color="#8065ff"
          wireframe
          emissive="#5030cc"
          emissiveIntensity={0.5}
        />
      </mesh>
    </Float>
  );
}

function Background3D() {
  return (
    <div className="scene">
      <Canvas camera={{ position: [0, 0, 6] }}>
        <ambientLight intensity={1} />
        <pointLight position={[5, 5, 5]} intensity={2} />
        <Stars radius={80} depth={50} count={1800} factor={4} />
        <FloatingShape />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.6}
        />
      </Canvas>
    </div>
  );
}

const initialData = {
  name: "Alex Morgan",
  role: "Creative Developer",
  bio: "I build immersive digital experiences, interactive websites and creative solutions using modern technologies.",
  email: "alex@example.com",
  github: "https://github.com",
  linkedin: "https://linkedin.com",
  color: "#8b72ff",
  skills: ["React", "JavaScript", "Three.js", "UI/UX"],
  projects: [
    {
      title: "3D Experience",
      description: "An interactive 3D web experience built with Three.js.",
      link: "https://github.com"
    },
    {
      title: "Creative Dashboard",
      description: "A modern dashboard with beautiful visualizations.",
      link: "https://github.com"
    }
  ]
};

function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

export default function App() {
  const [data, setData] = useState(initialData);
  const [newSkill, setNewSkill] = useState("");
  const [newProject, setNewProject] = useState({
    title: "",
    description: "",
    link: ""
  });

  const [activeTab, setActiveTab] = useState("profile");

  const updateField = (field, value) => {
    setData((previous) => ({
      ...previous,
      [field]: value
    }));
  };

  const addSkill = () => {
    const skill = newSkill.trim();
    if (!skill || data.skills.includes(skill)) return;

    updateField("skills", [...data.skills, skill]);
    setNewSkill("");
  };

  const removeSkill = (skill) => {
    updateField(
      "skills",
      data.skills.filter((item) => item !== skill)
    );
  };

  const addProject = () => {
    if (!newProject.title.trim()) return;

    updateField("projects", [
      ...data.projects,
      {
        title: newProject.title.trim(),
        description: newProject.description.trim(),
        link: newProject.link.trim()
      }
    ]);

    setNewProject({
      title: "",
      description: "",
      link: ""
    });
  };

  const removeProject = (index) => {
    updateField(
      "projects",
      data.projects.filter((_, i) => i !== index)
    );
  };

  const downloadPortfolio = () => {
    const accent = escapeHTML(data.color);
    const name = escapeHTML(data.name);
    const role = escapeHTML(data.role);
    const bio = escapeHTML(data.bio);
    const email = escapeHTML(data.email);
    const github = escapeHTML(data.github);
    const linkedin = escapeHTML(data.linkedin);

    const skills = data.skills
      .map(skill => `<span class="skill">${escapeHTML(skill)}</span>`)
      .join("");

    const projects = data.projects.map(project => `
      <article class="project">
        <h3>${escapeHTML(project.title)}</h3>
        <p>${escapeHTML(project.description)}</p>
        ${project.link
          ? `<a href="${escapeHTML(project.link)}" target="_blank" rel="noopener noreferrer">View project ↗</a>`
          : ""}
      </article>
    `).join("");

    const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${name} | Portfolio</title>
<style>
*{box-sizing:border-box}
body{margin:0;background:#080b16;color:#f5f5ff;font-family:Arial,sans-serif;line-height:1.7}
main{max-width:1000px;margin:auto;padding:60px 24px}
.hero{padding:100px 0 70px}
.tag{color:${accent};letter-spacing:3px;text-transform:uppercase}
h1{font-size:clamp(42px,8vw,76px);line-height:1.1;margin:20px 0}
h2{font-size:30px;margin-top:60px}
p{color:#aaaec4}
a{color:${accent};text-decoration:none}
.button{display:inline-block;padding:12px 22px;border:1px solid ${accent};border-radius:30px;margin:12px 8px 0 0}
.skills,.projects{display:flex;flex-wrap:wrap;gap:14px}
.skill,.project{border:1px solid #282c40;background:#121629;border-radius:16px;padding:16px}
.project{flex:1 1 260px}
.project h3{margin-top:0}
footer{margin-top:80px;color:#777d94}
</style>
</head>
<body>
<main>
<section class="hero">
<div class="tag">Personal Portfolio</div>
<h1>${name}</h1>
<h2 style="margin-top:0">${role}</h2>
<p>${bio}</p>
<a class="button" href="mailto:${email}">Contact Me</a>
<a class="button" href="${github}" target="_blank" rel="noopener noreferrer">GitHub</a>
<a class="button" href="${linkedin}" target="_blank" rel="noopener noreferrer">LinkedIn</a>
</section>
<section>
<h2>My Skills</h2>
<div class="skills">${skills}</div>
</section>
<section>
<h2>Featured Projects</h2>
<div class="projects">${projects}</div>
</section>
<footer>© ${new Date().getFullYear()} ${name}. All rights reserved.</footer>
</main>
</body>
</html>`;

    const blob = new Blob([html], {
      type: "text/html;charset=utf-8"
    });

    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `${data.name.trim().replace(/[^a-z0-9]+/gi, "-").toLowerCase() || "my"}-portfolio.html`;
    anchor.click();
    URL.revokeObjectURL(url);
  };

  const Input = ({ label, value, onChange, placeholder }) => (
    <label className="field">
      <span>{label}</span>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
    </label>
  );

  return (
    <div className="app">
      <Background3D />

      <header className="navbar">
        <a className="brand" href="#">
          <div className="brand-icon"><Code2 size={20} /></div>
          <span>Portfolio<span className="accent">3D</span></span>
        </a>

        <div className="nav-right">
          <span className="status">
            <span className="status-dot" />
            Editor ready
          </span>
          <button className="download-btn" onClick={downloadPortfolio}>
            <Download size={16} /> Export Portfolio
          </button>
        </div>
      </header>

      <section className="hero-heading">
        <div className="eyebrow"><Sparkles size={15} /> YOUR DIGITAL IDENTITY</div>
        <h1>Build your world.<br />
          <span className="gradient-text">Show your creativity.</span>
        </h1>
        <p>Create a stunning portfolio with a 3D experience.
          Customize your profile and see your changes instantly.</p>
      </section>

      <main className="workspace">
        <section className="editor panel">
          <div className="panel-heading">
            <div>
              <span className="section-label">CUSTOMIZATION</span>
              <h2>Portfolio Editor</h2>
            </div>
            <Sparkles color="#a38aff" size={20} />
          </div>

          <div className="tabs">
            <button
              className={activeTab === "profile" ? "tab active" : "tab"}
              onClick={() => setActiveTab("profile")}
            >
              <User size={15} /> Profile
            </button>
            <button
              className={activeTab === "skills" ? "tab active" : "tab"}
              onClick={() => setActiveTab("skills")}
            >
              <Code2 size={15} /> Skills
            </button>
            <button
              className={activeTab === "projects" ? "tab active" : "tab"}
              onClick={() => setActiveTab("projects")}
            >
              <Briefcase size={15} /> Projects
            </button>
          </div>

          {activeTab === "profile" && (
            <div className="editor-content">
              <h3>Personal Information</h3>
              <Input label="Full Name" value={data.name}
                onChange={v => updateField("name", v)} />
              <Input label="Professional Title" value={data.role}
                onChange={v => updateField("role", v)} />
              <label className="field">
                <span>About Me</span>
                <textarea rows="4" value={data.bio}
                  onChange={e => updateField("bio", e.target.value)} />
              </label>

              <h3>Contact & Social Links</h3>
              <Input label="Email Address" value={data.email}
                onChange={v => updateField("email", v)} />
              <Input label="GitHub URL" value={data.github}
                onChange={v => updateField("github", v)} />
              <Input label="LinkedIn URL" value={data.linkedin}
                onChange={v => updateField("linkedin", v)} />

              <h3><Palette size={16} /> Theme Color</h3>
              <div className="color-picker">
                <input type="color" value={data.color}
                  onChange={e => updateField("color", e.target.value)} />
                <span>{data.color.toUpperCase()}</span>
              </div>
            </div>
          )}

          {activeTab === "skills" && (
            <div className="editor-content">
              <h3>Manage Your Skills</h3>
              <p className="hint">Add the technologies and tools you work with.</p>
              <div className="add-row">
                <input placeholder="e.g. Python" value={newSkill}
                  onChange={e => setNewSkill(e.target.value)}
                  onKeyDown={e => e.key === "Enter" && addSkill()} />
                <button className="icon-btn" onClick={addSkill}>
                  <Plus size={18} />
                </button>
              </div>
              <div className="skill-list">
                {data.skills.map(skill => (
                  <div className="skill-item" key={skill}>
                    {skill}
                    <button onClick={() => removeSkill(skill)} aria-label={`Remove ${skill}`}>
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "projects" && (
            <div className="editor-content">
              <h3>Featured Projects</h3>
              <Input label="Project Name" value={newProject.title}
                onChange={v => setNewProject(p => ({ ...p, title: v }))} />
              <label className="field">
                <span>Description</span>
                <textarea rows="3" value={newProject.description}
                  onChange={e => setNewProject(p => ({
                    ...p, description: e.target.value
                  }))} />
              </label>
              <Input label="Project URL" value={newProject.link}
                onChange={v => setNewProject(p => ({ ...p, link: v }))} />
              <button className="add-project" onClick={addProject}>
                <Plus size={16} /> Add Project
              </button>

              <div className="project-list">
                {data.projects.map((project, index) => (
                  <div className="project-item" key={`${project.title}-${index}`}>
                    <div>
                      <strong>{project.title}</strong>
                      <p>{project.description}</p>
                    </div>
                    <button onClick={() => removeProject(index)} aria-label={`Remove ${project.title}`}>
                      <Trash2 size={15} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        <section className="preview panel">
          <div className="panel-heading preview-heading">
            <div>
              <span className="section-label">LIVE PREVIEW</span>
              <h2>Your Portfolio</h2>
            </div>
            <span className="preview-indicator"><Eye size={15} /> Live</span>
          </div>

          <div className="portfolio-card">
            <div className="preview-top">
              <span className="preview-logo">PORTFOLIO<span>®</span></span>
              <span className="availability"><span /> Available for work</span>
            </div>

            <div className="profile-visual">
              <div className="visual-orb" style={{ "--accent": data.color }}>
                <Sparkles size={35} />
              </div>
            </div>

            <div className="portfolio-intro">
              <span className="section-label">HELLO, I'M</span>
              <h1>{data.name || "Your Name"}</h1>
              <h2 style={{ color: data.color }}>{data.role || "Your Profession"}</h2>
              <p>{data.bio || "Your introduction will appear here."}</p>
              <a
                className="contact-button"
                style={{ background: data.color }}
                href={`mailto:${data.email}`}
              >
                Let's Connect <ExternalLink size={15} />
              </a>
            </div>

            <div className="preview-section">
              <h3>My Expertise</h3>
              <div className="preview-skills">
                {data.skills.map(skill => (
                  <span key={skill} style={{ borderColor: data.color }}>
                    {skill}
                  </span>
                ))}
                {data.skills.length === 0 && <span>Add some skills</span>}
              </div>
            </div>

            <div className="preview-section">
              <h3>Selected Projects</h3>
              <div className="preview-projects">
                {data.projects.map((project, index) => (
                  <article className="preview-project" key={`${project.title}-${index}`}>
                    <div className="project-number">
                      0{index + 1}
                    </div>
                    <div>
                      <h4>{project.title}</h4>
                      <p>{project.description}</p>
                    </div>
                    <ExternalLink size={17} />
                  </article>
                ))}
                {data.projects.length === 0 && <p>No projects added yet.</p>}
              </div>
            </div>

            <div className="preview-footer">
              <div className="social-links">
                <a href={data.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                  <Github size={18} />
                </a>
                <a href={data.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                  <Linkedin size={18} />
                </a>
                <a href={`mailto:${data.email}`} aria-label="Email">
                  <Mail size={18} />
                </a>
              </div>
              <span>© {new Date().getFullYear()} {data.name}</span>
            </div>
          </div>

          <button className="export-bottom" onClick={downloadPortfolio}>
            <Download size={17} /> Download Your Portfolio
          </button>
          <p className="preview-note">Your portfolio is generated locally in your browser.</p>
        </section>
      </main>

      <footer className="app-footer">
        <span>Made for creators and developers.</span>
        <span>Built with React + Three.js <Sparkles size={13} /></span>
      </footer>
    </div>
  );
}
