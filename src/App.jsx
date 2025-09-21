import { useState, useEffect } from 'react';
import './App.css';
import Ticket from './ticket';

function App() {
  const [formInput, setFormInput] = useState({ fullname: '', email: '', github: '' });
  const [ticketData, setTicketData] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [showTicket, setShowTicket] = useState(false);
  const [avatar, setAvatar] = useState(null);

  const handleAvatarUpload = (event) => {
    const file = event.target.files[0];
    if (file && (file.type === 'image/jpeg' || file.type === 'image/png') && file.size <= 500000) {
      const reader = new FileReader();
      reader.onload = () => setAvatar(reader.result);
      reader.readAsDataURL(file);
    } else {
      alert('Please upload a valid JPG or PNG file (max 500KB)');
    }
  };

  const generateTicket = (formData) => {
    const ticketId = `#${Date.now()}`;
    const currentDate = new Date();

    return {
      id: ticketId,
      fullname: formData.fullname.trim(),
      email: formData.email.trim(),
      github: formData.github.trim().startsWith('@') ? formData.github.trim() : `@${formData.github.trim()}`,
      generatedAt: currentDate.toLocaleDateString(),
      venue: 'Austin, TX',
      date: 'Jan 31, 2025',
    };
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormInput((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!formInput.fullname.trim()) {
      alert('Please enter your full name');
      return;
    }

    if (!formInput.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formInput.email.trim())) {
      alert('Please enter a valid email address');
      return;
    }

    if (!formInput.github.trim()) {
      alert('Please enter your GitHub username');
      return;
    }

    setIsGenerating(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      const newTicket = generateTicket(formInput);
      setTicketData(newTicket);
      setShowTicket(true);

      // Save to localStorage
      localStorage.setItem('formInput', JSON.stringify(formInput));

      // Reset form
      setFormInput({ fullname: '', email: '', github: '' });
    } catch (error) {
      console.error('Error generating ticket:', error);
      alert('❌ Error generating ticket. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('formInput') || '{}');
      if (saved.fullname) {
        setFormInput(saved);
      }
    } catch (error) {
      console.error('Error reading from localStorage:', error);
    }
  }, []);

  return (
    <main>
      <div className="container">
        {!showTicket ? (
          <>
            <div className="Header">
              <div className="logo">
                <img src="/assets/images/logo-mark.svg" alt="Logo" className="img-logo" />
              </div>

              <div className="header-text">
                <p className="header-paragraph">
                  <b>Your Journey to Coding Conf </b>
                </p>
                <p className="header-paragraph">
                  <b>2025 Starts Here!</b>
                </p>
                <p className="header-paragraph second">
                  Secure your spot at next year's biggest coding conference
                </p>
              </div>
            </div>

            <div className="image-form">
              <div className="upload">
                <span className="avatar-text">Upload Avatar</span>
                <div className="file-upload">
                  <input
                    type="file"
                    accept="image/jpeg,image/png"
                    onChange={handleAvatarUpload}
                    style={{ display: 'none' }}
                    id="avatar-upload"
                  />
                  <div className ="avatar-image">
                    <img src="/assets/images/icon-upload.svg" alt="upload"/>
                    <p>Drag and drop or click to upload</p>
                  </div>
                </div>
                <div>
                  <img src="/assets/images/icon-info.svg" alt="info" />
                  <span className="info">Upload your photo (JPG or PNG, max size: 500KB)</span>
                </div>
                {avatar && <img src={avatar} alt="Uploaded Avatar" className="avatar-preview" />}
              </div>

              <div className="input-form">
                <form onSubmit={handleSubmit}>
                  <label htmlFor="fullname">Full Name</label>
                  <input
                    id="fullname"
                    type="text"
                    name="fullname"
                    value={formInput.fullname}
                    onChange={handleChange}
                    required
                  />
                  <label htmlFor="email">Email Address</label>
                  <input
                    id="email"
                    type="email"
                    placeholder="example@email.com"
                    name="email"
                    value={formInput.email}
                    onChange={handleChange}
                    required
                  />
                  <label htmlFor="github">GitHub Username</label>
                  <input
                    id="github"
                    type="text"
                    placeholder="@yourusername"
                    name="github"
                    value={formInput.github}
                    onChange={handleChange}
                    required
                  />
                  <button type="submit" disabled={isGenerating}>
                    {isGenerating ? '⏳ Generating Ticket...' : '🎟️ Generate My Ticket'}
                  </button>
                </form>
              </div>
            </div>
          </>
        ) : (
          <div>
            <Ticket ticketData={ticketData} avatar = {avatar}/>
          </div>
        )}
      </div>
    </main>
  );
}

export default App;