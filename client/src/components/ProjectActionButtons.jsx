const getContrastColor = (hex) => {
  const normalized = hex.replace('#', '');
  const full = normalized.length === 3 ? normalized.split('').map((value) => `${value}${value}`).join('') : normalized;
  const channels = [0, 2, 4].map((offset) => parseInt(full.slice(offset, offset + 2), 16) / 255);
  const luminance = channels.map((channel) => (channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4));
  const relativeLuminance = (0.2126 * luminance[0]) + (0.7152 * luminance[1]) + (0.0722 * luminance[2]);
  const contrastWithBlack = (relativeLuminance + 0.05) / 0.05;
  const contrastWithWhite = 1.05 / (relativeLuminance + 0.05);
  return contrastWithBlack >= contrastWithWhite ? '#09090b' : '#ffffff';
};

const ProjectActionButtons = ({ actions = [], accent = '#3b82f6', className = '' }) => {
  const availableActions = actions.filter((action) => action && (action.href || action.onClick));
  if (!availableActions.length) return null;

  const style = { '--project-accent': accent, '--project-accent-contrast': getContrastColor(accent) };

  return (
    <div className={`project-action-buttons ${availableActions.length === 1 ? 'project-action-buttons-single' : ''} ${className}`} style={style}>
      {availableActions.map((action) => {
        const isGithub = action.kind === 'github';
        const icon = action.icon || (isGithub
          ? 'fa-brands fa-github'
          : action.kind === 'case-study'
            ? 'fa-solid fa-book-open'
            : action.kind === 'view-project'
              ? 'fa-solid fa-eye'
              : 'fa-solid fa-globe');
        const content = <>
          <i className={`project-action-leading ${icon}`} aria-hidden="true" />
          <span className="project-action-label">{action.label}</span>
          <i className="project-action-arrow fa-solid fa-arrow-up-right-from-square" aria-hidden="true" />
        </>;
        const classNames = `project-action-button ${isGithub ? 'project-action-github' : 'project-action-primary'}`;

        return action.href ? (
          <a
            key={`${action.kind || action.label}-${action.href}`}
            href={action.href}
            className={classNames}
            target={action.external ? '_blank' : undefined}
            rel={action.external ? 'noreferrer' : undefined}
            aria-label={action.ariaLabel || (action.external ? `${action.label}, opens in a new tab` : action.label)}
            onClick={action.onClick}
          >
            {content}
          </a>
        ) : (
          <button key={`${action.kind || action.label}-button`} type="button" onClick={action.onClick} className={classNames} aria-label={action.ariaLabel || action.label}>
            {content}
          </button>
        );
      })}
    </div>
  );
};

export default ProjectActionButtons;
