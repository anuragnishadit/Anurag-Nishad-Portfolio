/**
 * Renders the project's actual image if provided in MongoDB, or a tailored
 * 3D-styled interactive UI mockup matching each existing portfolio project.
 */
export default function ProjectVisual({ project }) {
  if (project.image) {
    return (
      <div className="project-visual has-image">
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          decoding="async"
        />
        <div className="project-visual-sheen" aria-hidden="true" />
      </div>
    );
  }

  const key = (project.title || "").toLowerCase();

  if (key.includes("student")) {
    return (
      <div className="project-visual visual-student" aria-hidden="true">
        <div className="mock-window">
          <div className="mock-bar">
            <span className="dot-r" />
            <span className="dot-y" />
            <span className="dot-g" />
            <span className="mock-url">student-dashboard.mern</span>
          </div>
          <div className="mock-body student-layout">
            <div className="mock-sidebar">
              <div className="ms-logo">SM</div>
              <div className="ms-line active" />
              <div className="ms-line" />
              <div className="ms-line" />
              <div className="ms-line short" />
            </div>
            <div className="mock-main">
              <div className="mock-stats">
                <div className="mock-stat cyan"><span>CRUD</span><b>ADD</b></div>
                <div className="mock-stat violet"><span>DB</span><b>READ</b></div>
                <div className="mock-stat blue"><span>API</span><b>EDIT</b></div>
              </div>
              <div className="mock-table">
                <div className="mt-row head"><i /><i /><i /></div>
                <div className="mt-row"><i /><i /><b className="pill-ok" /></div>
                <div className="mt-row"><i /><i /><b className="pill-ok" /></div>
                <div className="mt-row"><i /><i /><b className="pill-v" /></div>
              </div>
            </div>
          </div>
        </div>
        <div className="project-visual-badge">MERN CRUD</div>
      </div>
    );
  }

  if (key.includes("medical")) {
    return (
      <div className="project-visual visual-medical" aria-hidden="true">
        <div className="mock-window">
          <div className="mock-bar">
            <span className="dot-r" />
            <span className="dot-y" />
            <span className="dot-g" />
            <span className="mock-url">online-medical-store.app</span>
          </div>
          <div className="mock-body med-layout">
            <div className="med-hero">
              <div className="med-cross">+</div>
              <div>
                <div className="med-line lg" />
                <div className="med-line sm" />
              </div>
              <div className="med-btn">LOGIN</div>
            </div>
            <div className="med-grid">
              <div className="med-card"><div className="med-chip" /><div className="med-line" /></div>
              <div className="med-card"><div className="med-chip alt" /><div className="med-line" /></div>
              <div className="med-card"><div className="med-chip blue" /><div className="med-line" /></div>
            </div>
          </div>
        </div>
        <div className="project-visual-badge">ASP.NET + SQL</div>
      </div>
    );
  }

  if (key.includes("e-commerce") || key.includes("ecommerce")) {
    return (
      <div className="project-visual visual-ecom" aria-hidden="true">
        <div className="mock-window">
          <div className="mock-bar">
            <span className="dot-r" />
            <span className="dot-y" />
            <span className="dot-g" />
            <span className="mock-url">ecommerce-store.ui</span>
          </div>
          <div className="mock-body ecom-layout">
            <div className="ecom-nav">
              <div className="ecom-brand" />
              <div className="ecom-links"><i /><i /><i /></div>
              <div className="ecom-cart" />
            </div>
            <div className="ecom-banner">
              <div className="ecom-b-copy">
                <i className="w70" />
                <i className="w45" />
                <b />
              </div>
              <div className="ecom-orb" />
            </div>
            <div className="ecom-cards">
              <span />
              <span />
              <span />
            </div>
          </div>
        </div>
        <div className="project-visual-badge">FRONTEND UI</div>
      </div>
    );
  }

  return (
    <div className="project-visual visual-default" aria-hidden="true">
      <div className="mock-window">
        <div className="mock-bar">
          <span className="dot-r" />
          <span className="dot-y" />
          <span className="dot-g" />
          <span className="mock-url">project.dev</span>
        </div>
        <div className="mock-body code-layout">
          <div className="code-ln"><em className="c-p">const</em> app = <em className="c-c">express</em>();</div>
          <div className="code-ln"><em className="c-p">app</em>.use(<em className="c-g">"/api"</em>, routes);</div>
          <div className="code-ln"><em className="c-p">export default</em> Portfolio;</div>
        </div>
      </div>
      <div className="project-visual-badge">WEB APP</div>
    </div>
  );
}
