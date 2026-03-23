import React from 'react';
import './index.css';

interface LinkItem {
  id: string;
  title: string;
  desc: string;
  url: string;
  icon: string;
}

const affiliateLinks: LinkItem[] = [
  {
    id: '1',
    title: 'Divine Pooja Samagri 🪔',
    desc: 'Cycle Pure Natural Agarbatti, Dhoop',
    url: 'https://amzn.to/4s0e5h6',
    icon: '🔥'
  },
  {
    id: '2',
    title: 'Pure A2 Cow Ghee (For Diya & Prasad) 🍯',
    desc: 'Anveshan Bilona-Churned A2 Ghee',
    url: 'https://amzn.to/4t3ZLFc',
    icon: '🐄'
  },
  {
    id: '3',
    title: 'Pure Loban & Sambrani Dhoop 🌿',
    desc: 'Cycle Pure Vasu Loban for Positive Energy',
    url: 'https://amzn.to/3Nosgye',
    icon: '💨'
  },
  {
    id: '4',
    title: 'Beautiful Wooden Pooja Mandir 🛕',
    desc: 'Heartily Wall Mounted Mandir with LED Light',
    url: 'https://amzn.to/4sYuT8P',
    icon: '🏠'
  },
  {
    id: '5',
    title: 'Pure Brass Mata Rani Murti 🌺',
    desc: 'Ekhasa 100% Pure Brass Durga Maa Idol',
    url: 'https://amzn.to/3NAIe8w',
    icon: '🙏'
  }
];

function App() {
  return (
    <div className="container">
      <div className="glow-orb"></div>
      
      <div className="animate-slide-up">
        {/* Real User Profile Picture */}
        <img 
          src="https://yt3.googleusercontent.com/xoEvk8n1dMhv1y88V2Xp5RZfgyBn-2F0SrZQnf6JC05bwED9Shzvk_JH4pa31e0QFKQjS8nh0Q=s400-c-k-c0x00ffffff-no-rj" 
          alt="Profile" 
          className="profile-img" 
        />
        
        <h1 className="username">Bhajan Channel</h1>
        <p className="bio">Bringing peace through devotion. 🌸<br/>Find all my recommended spiritual items below!</p>
      </div>

      <div className="links-container">
        {affiliateLinks.map((link, index) => (
          <a 
            key={link.id} 
            href={link.url} 
            target="_blank" 
            rel="noopener noreferrer" 
            className={`link-card animate-slide-up delay-${index + 1}`}
          >
            <div className="link-icon">
              {link.icon}
            </div>
            <div className="link-content">
              <div className="link-title">{link.title}</div>
              <div className="link-desc">{link.desc}</div>
            </div>
            <div className="link-arrow">
              →
            </div>
          </a>
        ))}
      </div>

      <div className="social-links animate-slide-up delay-5">
        <a href="#" className="social-icon" aria-label="YouTube">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
          </svg>
        </a>
        <a href="#" className="social-icon" aria-label="Instagram">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/>
          </svg>
        </a>
      </div>

      <div className="footer animate-slide-up delay-5">
        <p>© 2026 Bhajan Channel. All Rights Reserved.</p>
      </div>
    </div>
  );
}

export default App;
