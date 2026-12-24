import { Check, Copy, ExternalLink, MoreVertical } from 'lucide-react';

function LinkButton({
  link,
  iconSrc,
  index,
  isMenuOpen,
  isCopied,
  onToggleMenu,
  onCopyLink,
  onCloseMenu,
}) {
  return (
    <div
      className={`link-item ${isMenuOpen ? 'menu-open' : ''}`}
      style={{ '--stagger-index': index }}
    >
      <a
        href={link.url}
        target="_blank"
        rel="noopener noreferrer"
        className="link-anchor"
      >
        {iconSrc && (
          <img
            src={iconSrc}
            alt=""
            className="link-icon"
            aria-hidden="true"
          />
        )}
        <span className="link-label">{link.title}</span>
      </a>

      <button
        type="button"
        className="link-more-btn"
        aria-label={`More options for ${link.title}`}
        aria-haspopup="menu"
        aria-expanded={isMenuOpen}
        onClick={(event) => {
          event.stopPropagation();
          onToggleMenu(link.id);
        }}
      >
        <MoreVertical size={18} strokeWidth={2.2} aria-hidden="true" />
      </button>

      {isMenuOpen && (
        <div
          className="link-menu"
          role="menu"
          aria-label={`Actions for ${link.title}`}
          onClick={(event) => event.stopPropagation()}
        >
          <button
            type="button"
            className="link-menu-item"
            role="menuitem"
            onClick={() => onCopyLink(link)}
          >
            {isCopied ? (
              <Check size={15} strokeWidth={2.3} aria-hidden="true" />
            ) : (
              <Copy size={15} strokeWidth={2} aria-hidden="true" />
            )}
            <span>{isCopied ? 'Link copied' : 'Copy link'}</span>
          </button>

          <a
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="link-menu-item"
            role="menuitem"
            onClick={onCloseMenu}
          >
            <ExternalLink size={15} strokeWidth={2} aria-hidden="true" />
            <span>Open link</span>
          </a>
        </div>
      )}
    </div>
  );
}

export default LinkButton;

