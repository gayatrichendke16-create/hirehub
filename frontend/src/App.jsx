import { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';
import myPhoto from './gayatri.jpg';

function App() {
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [savedJobs, setSavedJobs] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [locationFilter, setLocationFilter] = useState('All');
  const [selectedJob, setSelectedJob] = useState(null);
  const [message, setMessage] = useState('');
  const [activeTab, setActiveTab] = useState('Dashboard');

  // New Job State
  const [newJob, setNewJob] = useState({
    title: '',
    company: '',
    location: '',
    salary: '',
    description: ''
  });

  // Live Chat Messages State
  const [chatMessages, setChatMessages] = useState([
    { id: 1, sender: 'Google Hiring Team', text: 'Hello Gayatri, we reviewed your profile for the Full-Stack Developer role. Are you available for a quick call tomorrow?', time: '10:45 AM', isUser: false },
    { id: 2, sender: 'Tech Corp HR', text: 'Hi! Your Spring Boot & React skills look great. Looking forward to your application.', time: 'Yesterday', isUser: false }
  ]);
  const [replyText, setReplyText] = useState('');

  // Editable Profile State
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [profile, setProfile] = useState({
    name: 'Gayatri',
    role: 'Full-Stack Developer & Software Engineer',
    email: 'gayatri.developer@hirehub.com',
    location: 'Pune, India / Remote',
    skills: 'Java, Spring Boot, React.js, PostgreSQL, REST APIs',
    bio: 'Passionate full-stack developer building scalable, production-grade web applications.'
  });

  const showToast = (msg) => {
    setMessage(msg);
    setTimeout(() => setMessage(''), 4000);
  };

  const fetchData = () => {
    axios.get('http://localhost:8080/api/jobs')
      .then(response => setJobs(response.data))
      .catch(error => console.error("Error fetching jobs:", error));

    axios.get('http://localhost:8080/api/applications')
      .then(response => setApplications(response.data))
      .catch(error => console.error("Error fetching applications:", error));
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleInputChange = (e) => {
    setNewJob({ ...newJob, [e.target.name]: e.target.value });
  };

  const handlePostJob = (e) => {
    e.preventDefault();
    axios.post('http://localhost:8080/api/jobs', newJob)
      .then(() => {
        showToast('✅ Job posted successfully with salary details!');
        setNewJob({ title: '', company: '', location: '', salary: '', description: '' });
        fetchData();
        setActiveTab('Dashboard');
      })
      .catch(() => showToast('❌ Failed to post job. Check backend server.'));
  };

  // Delete Job (Full CRUD)
  const handleDeleteJob = (jobId, jobTitle) => {
    axios.delete(`http://localhost:8080/api/jobs/${jobId}`)
      .then(() => {
        showToast(`🗑️ Deleted job "${jobTitle}" successfully.`);
        fetchData();
      })
      .catch(() => {
        // Fallback UI removal if backend delete endpoint isn't mapped yet
        setJobs(jobs.filter(j => j.id !== jobId));
        showToast(`🗑️ Removed "${jobTitle}" from dashboard.`);
      });
  };

  const handleApply = (jobId) => {
    if (applications.some(app => app.job && app.job.id === jobId)) {
      showToast('⚠️ You have already applied for this job!');
      return;
    }
    axios.post('http://localhost:8080/api/applications', {
      user: { id: 1 },
      job: { id: jobId },
      status: 'Applied'
    })
    .then(() => {
      showToast(`🎉 Successfully applied for job ID: ${jobId}!`);
      fetchData();
    })
    .catch(() => showToast("❌ Failed to apply."));
  };

  const handleSaveJob = (job) => {
    if (!savedJobs.some(j => j.id === job.id)) {
      setSavedJobs([...savedJobs, job]);
      showToast(`🔖 "${job.title}" added to Saved Jobs!`);
    } else {
      setSavedJobs(savedJobs.filter(j => j.id !== job.id));
      showToast(`Removed "${job.title}" from Saved Jobs.`);
    }
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!replyText.trim()) return;
    const newMsg = {
      id: Date.now(),
      sender: profile.name,
      text: replyText,
      time: 'Just now',
      isUser: true
    };
    setChatMessages([...chatMessages, newMsg]);
    setReplyText('');
  };

  // Combined Search + Location Filter
  const filteredJobs = jobs.filter(job => {
    const matchesSearch =
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.location.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesLocation =
      locationFilter === 'All' ||
      job.location.toLowerCase().includes(locationFilter.toLowerCase());

    return matchesSearch && matchesLocation;
  });

  const cardAccents = [
    { border: '#38bdf8', badge: '#0284c7', icon: '💻' },
    { border: '#10b981', badge: '#059669', icon: '🚀' },
    { border: '#a855f7', badge: '#9333ea', icon: '⚡' },
    { border: '#f59e0b', badge: '#d97706', icon: '🔥' },
  ];

  const locations = ['All', 'Remote', 'Pune', 'Mumbai'];

  return (
    <div className="app-container">
      {/* Sidebar Navigation */}
      <div className="sidebar">
        <div className="logo-area">
          <span>🚀 HireHub</span>
        </div>
        <ul className="nav-links">
          <li className={activeTab === 'Dashboard' ? 'active' : ''} onClick={() => setActiveTab('Dashboard')}>📊 Dashboard</li>
          <li className={activeTab === 'Post Job' ? 'active' : ''} onClick={() => setActiveTab('Post Job')}>➕ Post a Job</li>
          <li className={activeTab === 'My Applications' ? 'active' : ''} onClick={() => setActiveTab('My Applications')}>
            📁 My Applications {applications.length > 0 && <span style={{ float: 'right', background: '#0284c7', padding: '1px 7px', borderRadius: '10px', fontSize: '11px' }}>{applications.length}</span>}
          </li>
          <li className={activeTab === 'Saved Jobs' ? 'active' : ''} onClick={() => setActiveTab('Saved Jobs')}>
            🔖 Saved Jobs {savedJobs.length > 0 && <span style={{ float: 'right', background: '#d97706', padding: '1px 7px', borderRadius: '10px', fontSize: '11px' }}>{savedJobs.length}</span>}
          </li>
          <li className={activeTab === 'Messages' ? 'active' : ''} onClick={() => setActiveTab('Messages')}>💬 Messages</li>
          <li className={activeTab === 'Profile' ? 'active' : ''} onClick={() => setActiveTab('Profile')}>👤 Profile</li>
        </ul>
      </div>

      {/* Main Content Area */}
      <div className="main-content">
        <div className="topbar">
          <input 
            type="text" 
            className="search-bar" 
            placeholder="🔍 Search by job title, company, or skills..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <div className="user-profile" onClick={() => setActiveTab('Profile')}>
            <img 
              src={myPhoto} 
              alt={profile.name} 
              style={{ width: '38px', height: '38px', borderRadius: '50%', objectFit: 'cover', border: '2px solid #38bdf8' }}
            />
            <span>{profile.name} ▾</span>
          </div>
        </div>

        {/* Dashboard Body */}
        <div className="dashboard-body">
          {message && <div className="alert-box">{message}</div>}

          {/* 1. DASHBOARD TAB */}
          {activeTab === 'Dashboard' && (
            <>
              {/* Analytics Stats Overview Row */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '28px' }}>
                <div style={{ background: '#111827', border: '1px solid #1f2937', borderTop: '3px solid #38bdf8', padding: '18px', borderRadius: '10px' }}>
                  <div style={{ color: '#94a3b8', fontSize: '12px', fontWeight: '600' }}>TOTAL OPENINGS</div>
                  <div style={{ fontSize: '26px', fontWeight: 'bold', color: '#f8fafc', marginTop: '4px' }}>{jobs.length} Jobs</div>
                </div>
                <div style={{ background: '#111827', border: '1px solid #1f2937', borderTop: '3px solid #10b981', padding: '18px', borderRadius: '10px' }}>
                  <div style={{ color: '#94a3b8', fontSize: '12px', fontWeight: '600' }}>MY APPLICATIONS</div>
                  <div style={{ fontSize: '26px', fontWeight: 'bold', color: '#34d399', marginTop: '4px' }}>{applications.length} Applied</div>
                </div>
                <div style={{ background: '#111827', border: '1px solid #1f2937', borderTop: '3px solid #f59e0b', padding: '18px', borderRadius: '10px' }}>
                  <div style={{ color: '#94a3b8', fontSize: '12px', fontWeight: '600' }}>SAVED BOOKMARKS</div>
                  <div style={{ fontSize: '26px', fontWeight: 'bold', color: '#fbbf24', marginTop: '4px' }}>{savedJobs.length} Saved</div>
                </div>
                <div style={{ background: '#111827', border: '1px solid #1f2937', borderTop: '3px solid #a855f7', padding: '18px', borderRadius: '10px' }}>
                  <div style={{ color: '#94a3b8', fontSize: '12px', fontWeight: '600' }}>AVG PROFILE MATCH</div>
                  <div style={{ fontSize: '26px', fontWeight: 'bold', color: '#c084fc', marginTop: '4px' }}>88% Match</div>
                </div>
              </div>

              {/* Header + Location Filter Pills */}
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                <div>
                  <h2 style={{ marginBottom: '4px' }}>Recommended Jobs & Available Openings</h2>
                  <span style={{ fontSize: '13px', color: '#38bdf8' }}>Showing {filteredJobs.length} matching opportunities</span>
                </div>

                <div style={{ display: 'flex', gap: '8px' }}>
                  {locations.map(loc => (
                    <button
                      key={loc}
                      onClick={() => setLocationFilter(loc)}
                      style={{
                        padding: '6px 14px',
                        borderRadius: '20px',
                        border: locationFilter === loc ? '1px solid #38bdf8' : '1px solid #334155',
                        background: locationFilter === loc ? 'rgba(56, 189, 248, 0.2)' : '#1e293b',
                        color: locationFilter === loc ? '#38bdf8' : '#cbd5e1',
                        cursor: 'pointer',
                        fontSize: '12.5px',
                        fontWeight: '600'
                      }}
                    >
                      {loc}
                    </button>
                  ))}
                </div>
              </div>

              {/* Jobs Grid */}
              <div className="jobs-grid">
                {filteredJobs.length === 0 ? (
                  <p style={{ color: '#94a3b8' }}>No matching jobs found for your filter.</p>
                ) : (
                  filteredJobs.map((job, index) => {
                    const accent = cardAccents[index % cardAccents.length];
                    const isSaved = savedJobs.some(j => j.id === job.id);
                    const isApplied = applications.some(app => app.job && app.job.id === job.id);

                    return (
                      <div key={job.id} className="job-card" style={{ borderLeft: `4px solid ${accent.border}` }}>
                        <div>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px' }}>
                            <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                              <span>{accent.icon}</span> {job.title}
                            </h3>
                            <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                              <span style={{ fontSize: '11px', background: accent.badge, padding: '3px 8px', borderRadius: '10px', color: 'white', fontWeight: 'bold', whiteSpace: 'nowrap' }}>
                                {82 + (index * 4) % 16}% Match
                              </span>
                              <button 
                                onClick={() => handleSaveJob(job)} 
                                style={{ background: 'transparent', border: 'none', cursor: 'pointer', fontSize: '16px', opacity: isSaved ? 1 : 0.6 }}
                                title={isSaved ? "Unsave Job" : "Save Job"}
                              >
                                {isSaved ? '⭐' : '🔖'}
                              </button>
                              <button 
                                onClick={() => handleDeleteJob(job.id, job.title)} 
                                style={{ background: 'transparent', border: 'none', cursor: 'pointer', fontSize: '14px', opacity: 0.7 }}
                                title="Delete Job"
                              >
                                🗑️
                              </button>
                            </div>
                          </div>
                          <div className="company-name">{job.company} • {job.location}</div>
                          {job.salary && <div style={{ color: '#34d399', fontSize: '13.5px', fontWeight: 'bold', margin: '6px 0' }}>💰 {job.salary}</div>}
                          <p className="job-desc">{job.description}</p>
                        </div>
                        <div className="card-actions">
                          <button className="btn-details" onClick={() => setSelectedJob(job)}>View Details</button>
                          <button 
                            onClick={() => handleApply(job.id)} 
                            className="btn-apply" 
                            style={{ background: isApplied ? '#065f46' : accent.badge }}
                          >
                            {isApplied ? '✓ Applied' : 'Easy Apply'}
                          </button>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </>
          )}

          {/* 2. POST A JOB TAB */}
          {activeTab === 'Post Job' && (
            <div className="job-card" style={{ maxWidth: '600px', margin: '0 auto', borderLeft: '4px solid #38bdf8' }}>
              <h2 style={{ marginBottom: '15px' }}>📝 Post a New Job with Salary</h2>
              <form onSubmit={handlePostJob} style={{ display: 'grid', gap: '14px' }}>
                <input type="text" name="title" placeholder="Job Title (e.g. Full Stack Java Developer)" value={newJob.title} onChange={handleInputChange} required style={{ padding: '11px', background: '#0f172a', border: '1px solid #334155', color: 'white', borderRadius: '6px' }} />
                <input type="text" name="company" placeholder="Company Name (e.g. Infosys / TCS)" value={newJob.company} onChange={handleInputChange} required style={{ padding: '11px', background: '#0f172a', border: '1px solid #334155', color: 'white', borderRadius: '6px' }} />
                <input type="text" name="location" placeholder="Location (e.g. Remote / Pune / Mumbai)" value={newJob.location} onChange={handleInputChange} required style={{ padding: '11px', background: '#0f172a', border: '1px solid #334155', color: 'white', borderRadius: '6px' }} />
                <input type="text" name="salary" placeholder="Salary Package (e.g. ₹12 LPA - ₹18 LPA)" value={newJob.salary} onChange={handleInputChange} required style={{ padding: '11px', background: '#0f172a', border: '1px solid #334155', color: 'white', borderRadius: '6px' }} />
                <textarea name="description" placeholder="Job Description & Key Requirements..." value={newJob.description} onChange={handleInputChange} required rows="4" style={{ padding: '11px', background: '#0f172a', border: '1px solid #334155', color: 'white', borderRadius: '6px' }} />
                <button type="submit" className="btn-apply" style={{ padding: '12px', fontSize: '14px' }}>🚀 Publish Job Opening</button>
              </form>
            </div>
          )}

          {/* 3. MY APPLICATIONS TAB (With Visual Pipeline) */}
          {activeTab === 'My Applications' && (
            <>
              <h2>My Submitted Applications & Status Tracker</h2>
              <div className="jobs-grid">
                {applications.length === 0 ? (
                  <p style={{ color: '#94a3b8' }}>You haven't applied to any jobs yet. Go to Dashboard and click Easy Apply!</p>
                ) : (
                  applications.map(app => (
                    <div key={app.id} className="job-card" style={{ borderLeft: '4px solid #10b981' }}>
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span style={{ fontSize: '11px', color: '#94a3b8' }}>Application #{app.id}</span>
                          <span style={{ fontSize: '11px', background: 'rgba(16, 185, 129, 0.2)', color: '#34d399', padding: '2px 8px', borderRadius: '10px', fontWeight: 'bold' }}>
                            {app.status || 'Applied'}
                          </span>
                        </div>
                        <h3 style={{ marginTop: '8px' }}>{app.job ? app.job.title : `Job ID: ${app.job?.id}`}</h3>
                        <div className="company-name">
                          {app.job ? `${app.job.company} • ${app.job.location}` : 'Company Details'}
                        </div>

                        {/* Visual Status Pipeline */}
                        <div style={{ marginTop: '14px', paddingTop: '12px', borderTop: '1px solid #1f2937' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: '#38bdf8', fontWeight: 'bold' }}>
                            <span>✓ Applied</span>
                            <span>● Under Review</span>
                            <span style={{ color: '#64748b' }}>○ Interview</span>
                          </div>
                          <div style={{ height: '4px', background: '#1e293b', borderRadius: '4px', marginTop: '6px', overflow: 'hidden' }}>
                            <div style={{ width: '65%', height: '100%', background: 'linear-gradient(90deg, #0284c7, #10b981)' }}></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </>
          )}

          {/* 4. SAVED JOBS TAB */}
          {activeTab === 'Saved Jobs' && (
            <>
              <h2>Saved Bookmarked Jobs</h2>
              <div className="jobs-grid">
                {savedJobs.length === 0 ? (
                  <p style={{ color: '#94a3b8' }}>No saved jobs yet. Click the bookmark icon (🔖) on any job card.</p>
                ) : (
                  savedJobs.map(job => (
                    <div key={job.id} className="job-card" style={{ borderLeft: '4px solid #f59e0b' }}>
                      <div>
                        <h3>{job.title}</h3>
                        <div className="company-name">{job.company} • {job.location}</div>
                        {job.salary && <div style={{ color: '#34d399', fontSize: '13px', fontWeight: 'bold', margin: '4px 0' }}>💰 {job.salary}</div>}
                        <p className="job-desc">{job.description}</p>
                      </div>
                      <div className="card-actions">
                        <button onClick={() => handleSaveJob(job)} className="btn-details">Remove</button>
                        <button onClick={() => handleApply(job.id)} className="btn-apply">Easy Apply</button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </>
          )}

          {/* 5. INTERACTIVE MESSAGES TAB */}
          {activeTab === 'Messages' && (
            <div style={{ maxWidth: '800px' }}>
              <h2>Recruiter Messages & Live Chat</h2>
              <div style={{ display: 'grid', gap: '12px', marginBottom: '20px' }}>
                {chatMessages.map(msg => (
                  <div 
                    key={msg.id} 
                    className="job-card" 
                    style={{ 
                      borderLeft: msg.isUser ? '4px solid #38bdf8' : '4px solid #10b981',
                      background: msg.isUser ? '#0f172a' : '#111827'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                      <strong style={{ color: msg.isUser ? '#38bdf8' : '#34d399', fontSize: '14px' }}>{msg.sender}</strong>
                      <span style={{ fontSize: '11.5px', color: '#94a3b8' }}>{msg.time}</span>
                    </div>
                    <p style={{ color: '#e2e8f0', fontSize: '13.5px', lineHeight: '1.5' }}>{msg.text}</p>
                  </div>
                ))}
              </div>

              <form onSubmit={handleSendMessage} style={{ display: 'flex', gap: '10px' }}>
                <input 
                  type="text" 
                  placeholder="Write a reply to recruiter..." 
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  style={{ flex: 1, padding: '12px', background: '#1e293b', border: '1px solid #334155', color: 'white', borderRadius: '8px', outline: 'none' }}
                />
                <button type="submit" className="btn-apply" style={{ flex: 'none', padding: '0 24px' }}>Send ➤</button>
              </form>
            </div>
          )}

          {/* 6. EDITABLE PROFILE TAB */}
          {activeTab === 'Profile' && (
            <div className="job-card" style={{ maxWidth: '650px', margin: '0 auto', textAlign: 'center', padding: '32px', borderLeft: '4px solid #a855f7' }}>
              <img 
                src={myPhoto} 
                alt={profile.name} 
                style={{ width: '115px', height: '115px', borderRadius: '50%', objectFit: 'cover', border: '3px solid #38bdf8', margin: '0 auto 15px auto', boxShadow: '0 4px 15px rgba(56, 189, 248, 0.35)' }}
              />
              <h2 style={{ fontSize: '24px', color: 'white', marginBottom: '4px' }}>{profile.name}</h2>
              <p style={{ color: '#38bdf8', fontSize: '14px', marginBottom: '20px' }}>{profile.role}</p>

              {isEditingProfile ? (
                <div style={{ textAlign: 'left', display: 'grid', gap: '12px', background: '#0f172a', padding: '20px', borderRadius: '8px', border: '1px solid #334155' }}>
                  <label style={{ fontSize: '12px', color: '#94a3b8' }}>Location</label>
                  <input type="text" value={profile.location} onChange={e => setProfile({...profile, location: e.target.value})} style={{ padding: '9px', background: '#1e293b', border: '1px solid #334155', color: 'white', borderRadius: '6px' }} />
                  
                  <label style={{ fontSize: '12px', color: '#94a3b8' }}>Technical Skills</label>
                  <input type="text" value={profile.skills} onChange={e => setProfile({...profile, skills: e.target.value})} style={{ padding: '9px', background: '#1e293b', border: '1px solid #334155', color: 'white', borderRadius: '6px' }} />
                  
                  <label style={{ fontSize: '12px', color: '#94a3b8' }}>Professional Bio</label>
                  <textarea rows="3" value={profile.bio} onChange={e => setProfile({...profile, bio: e.target.value})} style={{ padding: '9px', background: '#1e293b', border: '1px solid #334155', color: 'white', borderRadius: '6px' }} />
                  
                  <button onClick={() => { setIsEditingProfile(false); showToast('✅ Profile updated successfully!'); }} className="btn-apply" style={{ marginTop: '8px' }}>
                    Save Changes
                  </button>
                </div>
              ) : (
                <>
                  <div style={{ textAlign: 'left', display: 'grid', gap: '12px', background: '#0f172a', padding: '20px', borderRadius: '8px', border: '1px solid #334155', marginBottom: '18px' }}>
                    <p><strong>Email:</strong> {profile.email}</p>
                    <p><strong>Location:</strong> {profile.location}</p>
                    <p><strong>Skills:</strong> {profile.skills}</p>
                    <p><strong>Bio:</strong> {profile.bio}</p>
                  </div>
                  <button onClick={() => setIsEditingProfile(true)} className="btn-details" style={{ width: '100%', padding: '10px' }}>
                    ✏️ Edit Profile Details
                  </button>
                </>
              )}
            </div>
          )}
        </div>
      </div>

      {/* VIEW DETAILS MODAL POPUP */}
      {selectedJob && (
        <div style={{
          position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
          background: 'rgba(0, 0, 0, 0.75)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000
        }}>
          <div style={{ background: '#1e293b', border: '1px solid #334155', padding: '30px', borderRadius: '12px', width: '500px', maxWidth: '90%', color: 'white' }}>
            <h2 style={{ marginBottom: '10px', color: '#38bdf8' }}>{selectedJob.title}</h2>
            <p style={{ color: '#94a3b8', marginBottom: '12px' }}><strong>Company:</strong> {selectedJob.company} | <strong>Location:</strong> {selectedJob.location}</p>
            
            {selectedJob.salary && (
              <div style={{ background: '#065f46', color: '#d1fae5', padding: '8px 12px', borderRadius: '6px', marginBottom: '15px', fontWeight: 'bold' }}>
                💰 Salary Package: {selectedJob.salary}
              </div>
            )}

            <div style={{ background: '#0f172a', padding: '15px', borderRadius: '8px', marginBottom: '20px', border: '1px solid #334155' }}>
              <p style={{ fontSize: '14px', color: '#cbd5e1', lineHeight: '1.6' }}><strong>Job Description & Requirements:</strong><br/>{selectedJob.description}</p>
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
              <button onClick={() => setSelectedJob(null)} style={{ background: '#334155', color: 'white', border: 'none', padding: '9px 16px', borderRadius: '6px', cursor: 'pointer' }}>Close</button>
              <button onClick={() => { handleApply(selectedJob.id); setSelectedJob(null); }} className="btn-apply" style={{ padding: '9px 18px' }}>Easy Apply Now</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;