"use client";
import React, { useState } from 'react';
import { personal_info, about } from '../assets/info.js';
import { projects } from '../assets/data.js';

export default function ChangePage() {
  // Local state for editing
  const [info, setInfo] = useState(personal_info);
  const [aboutData, setAboutData] = useState(about);
  const [projectList, setProjectList] = useState(projects);
  const [aboutImage, setAboutImage] = useState(about.landing_page.image);

  // Handle image upload
  // Handle about landing page image upload
  const handleAboutImageChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setAboutImage(URL.createObjectURL(e.target.files[0]));
    }
  };

  // Handle form changes (example for one field)
  const handleInfoChange = (e) => {
    setInfo({ ...info, [e.target.name]: e.target.value });
  };
  const handleAboutLandingChange = (e) => {
    setAboutData({
      ...aboutData,
      landing_page: {
        ...aboutData.landing_page,
        [e.target.name]: e.target.value,
      },
    });
  };
  const handleProjectChange = (idx, e) => {
    const updated = [...projectList];
    updated[idx] = { ...updated[idx], [e.target.name]: e.target.value };
    setProjectList(updated);
  };

  // Simulate save (would need backend for real save)
  const handleSave = () => {
    alert('This would save the data to the backend or file.');
  };

  return (
    <div style={{ padding: 32 }}>
      <h1>Edit Personal Info</h1>
      <form>
        {Object.entries(info).map(([key, value]) =>
          typeof value === 'object' ? null : (
            <div key={key} style={{ marginBottom: 8 }}>
              <label>{key}: <input name={key} value={value} onChange={handleInfoChange} /></label>
            </div>
          )
        )}
        {/* Social media links */}
        <h3>Social Media</h3>
        {Object.entries(info.social_media || {}).map(([key, value]) => (
          <div key={key} style={{ marginBottom: 8 }}>
            <label>{key}: <input name={key} value={value} onChange={e => setInfo({
              ...info,
              social_media: { ...info.social_media, [key]: e.target.value },
            })} /></label>
          </div>
        ))}
      </form>
      <h1>Edit About Landing Page</h1>
      <form>
        {Object.entries(aboutData.landing_page).map(([key, value]) =>
          key === 'image' ? (
            <div key={key} style={{ marginBottom: 8 }}>
              <label>Image: <input type="file" accept="image/*" onChange={handleAboutImageChange} /></label>
              {aboutImage && <img src={aboutImage} alt="Preview" style={{ width: 100, height: 100 }} />}
            </div>
          ) : (
            <div key={key} style={{ marginBottom: 8 }}>
              <label>{key}: <input name={key} value={value} onChange={handleAboutLandingChange} /></label>
            </div>
          )
        )}
      </form>
      <h1>Edit Projects</h1>
      {projectList.map((proj, idx) => (
        <form key={idx} style={{ border: '1px solid #ccc', marginBottom: 16, padding: 8 }}>
          {Object.entries(proj).map(([key, value]) =>
            key === 'src' ? (
              <div key={key} style={{ marginBottom: 8 }}>
                <label>Image: <input type="file" accept="image/*" onChange={e => {
                  const file = e.target.files && e.target.files[0];
                  if (file) {
                    const url = URL.createObjectURL(file);
                    const updated = [...projectList];
                    updated[idx][key] = url;
                    setProjectList(updated);
                  }
                }} /></label>
                {proj.src && <img src={proj.src} alt="Preview" style={{ width: 100, height: 100 }} />}
              </div>
            ) : Array.isArray(value) ? null : (
              <div key={key} style={{ marginBottom: 8 }}>
                <label>{key}: <input name={key} value={value} onChange={e => handleProjectChange(idx, e)} /></label>
              </div>
            )
          )}
        </form>
      ))}
      <button onClick={handleSave} style={{ marginTop: 24 }}>Save Changes</button>
      <p style={{ color: 'gray' }}><i>Note: Actual file update requires backend support.</i></p>
    </div>
  );
}
