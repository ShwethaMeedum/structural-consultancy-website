import React from 'react';
import '../styles/futuristic-art.css';
import '../styles/our-team-section.css';

export default function FuturisticArtwork({ className = '', style = {}, children }) {
  return (
    <div className={`futuristic-art-root bg-white ${className}`} style={style}>
      {/* Removed the blue background SVG and all its elements */}
      {/* Foreground area: if children are provided, render them inside a content container; otherwise fall back to small card */}
      <div className="pg-foreground">
        {children ? (
          <div className="pg-foreground-content">
            {children}
          </div>
        ) : (
          <div className="team-section">
            <div className="section-intro">
              <h2>Our Team</h2>
              <p>Meet the people behind the scenes</p>
            </div>
            <div className="team-grid">
              <div className="team-card">
                <div className="team-card-avatar">
                  <img src="team-member-1.jpg" alt="Team Member 1" />
                </div>
                <h3>John Doe</h3>
                <p>Structural Engineer</p>
              </div>
              <div className="team-card">
                <div className="team-card-avatar">
                  <img src="team-member-2.jpg" alt="Team Member 2" />
                </div>
                <h3>Jane Smith</h3>
                <p>Architectural Designer</p>
              </div>
              <div className="team-card">
                <div className="team-card-avatar">
                  <img src="team-member-3.jpg" alt="Team Member 3" />
                </div>
                <h3>Bob Johnson</h3>
                <p>Project Manager</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
