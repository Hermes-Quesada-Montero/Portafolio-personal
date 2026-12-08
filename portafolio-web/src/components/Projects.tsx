import React, { useEffect, useState } from 'react';
import './Projects.css';

interface Project {
  id: number;
  title: string;
  description: string;
  technologies: string;
  imageUrl?: string;
  projectUrl?: string; // Nombre del campo donde guardas el enlace al proyecto web
}

export const Projects: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const baseUrl = import.meta.env.VITE_API_URL || '';
        const response = await fetch(`${baseUrl}/api/projects`);
        if (!response.ok) {
          throw new Error('Error al obtener los proyectos');
        }
        const data = await response.json();
        setProjects(data);
      } catch (err: any) {
        setError(err.message || 'Error al cargar los proyectos');
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  if (loading) return <div className="projects-loading">Cargando proyectos...</div>;
  if (error) return <div className="projects-error">{error}</div>;

  return (
    <section id="projects" className="projects-section">
      <span className="section-subtitle">WHAT I'VE BUILT</span>
      <h2 className="section-title">My Projects</h2>
      <p className="section-description">
        All projects below were entirely designed, developed and deployed by me.
      </p>

      <div className="projects-grid">
        {projects.map((project) => (
          <div key={project.id} className="project-card">
            {/* Si existe projectUrl, envolvemos la imagen en un link */}
            {project.imageUrl && (
              project.projectUrl ? (
                <a 
                  href={project.projectUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="project-image-link"
                >
                  <img 
                    src={project.imageUrl} 
                    alt={project.title} 
                    className="project-image" 
                  />
                </a>
              ) : (
                <img 
                  src={project.imageUrl} 
                  alt={project.title} 
                  className="project-image" 
                />
              )
            )}

            <div className="project-content">
              {/* Enlace opcional en el título */}
              {project.projectUrl ? (
                <h3 className="project-title">
                  <a href={project.projectUrl} target="_blank" rel="noopener noreferrer">
                    {project.title}
                  </a>
                </h3>
              ) : (
                <h3 className="project-title">{project.title}</h3>
              )}

              <p className="project-description">{project.description}</p>

              <div className="project-tags">
                {project.technologies.split(',').map((tech, index) => (
                  <span key={index} className="tech-tag">
                    {tech.trim()}
                  </span>
                ))}
              </div>

              {/* Botón explícito para visitar el sitio */}
              {project.projectUrl && (
                <div className="project-actions">
                  <a 
                    href={project.projectUrl} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="btn-visit"
                  >
                    Ver Proyecto en Vivo ↗
                  </a>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;