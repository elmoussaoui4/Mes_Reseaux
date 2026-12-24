import { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import ProfileHeader from './components/ProfileHeader';
import LinkButton from './components/LinkButton';
import CardFooter from './components/CardFooter';
import { LINKS, PROFILE } from './data/links';
import myImage from './assets/Aura.jpg';
import portfolioIcon from './assets/icons/portfolio.svg';
import githubIcon from './assets/icons/github.svg';
import linkedinIcon from './assets/icons/linkedin.svg';
import instagramIcon from './assets/icons/instagram.svg';
import whatsappIcon from './assets/icons/whatsapp.svg';
import './App.css';

// Images des boutons (remplacez facilement les imports ci-dessus ou les chemins ici)
const LINK_ICONS = {
  'portfolio': portfolioIcon,       // Portfolio
  'github': githubIcon,    // GitHub
  'linkedin': linkedinIcon,    // LinkedIn
  'instagram': instagramIcon,     // Instagram
  'whatsapp': whatsappIcon,       // WhatsApp
};

function App() {
  const [openMenuId, setOpenMenuId] = useState(null);
  const [copiedId, setCopiedId] = useState(null);
  const [toastMessage, setToastMessage] = useState('');

  useEffect(() => {
    const handleClickOutside = () => {
      setOpenMenuId(null);
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpenMenuId(null);
      }
    };

    document.addEventListener('click', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('click', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  useEffect(() => {
    if (!toastMessage) return undefined;

    const timer = window.setTimeout(() => {
      setToastMessage('');
      setCopiedId(null);
    }, 2400);

    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const handleToggleMenu = (id) => {
    setOpenMenuId((current) => (current === id ? null : id));
  };

  const handleCopyLink = async (link) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(link.url);
      } else {
        const tempInput = document.createElement('textarea');
        tempInput.value = link.url;
        tempInput.setAttribute('readonly', '');
        tempInput.style.position = 'absolute';
        tempInput.style.left = '-9999px';
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
      }

      setCopiedId(link.id);
      setToastMessage(`Copied "${link.title}" link`);
      setOpenMenuId(null);
    } catch {
      setToastMessage('Could not copy link');
      setOpenMenuId(null);
    }
  };

  return (
    <main className="page-container">
      <section className="linktree-card" aria-label={`${PROFILE.username} links`}>
        <ProfileHeader
          avatarSrc={myImage}
          username={PROFILE.username}
          description={PROFILE.description}
        />

        <nav className="links-list" aria-label="Featured links">
          {LINKS.map((link, index) => (
            <LinkButton
              key={link.id}
              link={link}
              iconSrc={LINK_ICONS[link.id]}
              index={index}
              isMenuOpen={openMenuId === link.id}
              isCopied={copiedId === link.id}
              onToggleMenu={handleToggleMenu}
              onCopyLink={handleCopyLink}
              onCloseMenu={() => setOpenMenuId(null)}
            />
          ))}
        </nav>

        <CardFooter />
      </section>

      {toastMessage && (
        <div className="toast" role="status" aria-live="polite">
          <Check size={16} strokeWidth={2.5} aria-hidden="true" />
          <span>{toastMessage}</span>
        </div>
      )}
    </main>
  );
}

export default App;
