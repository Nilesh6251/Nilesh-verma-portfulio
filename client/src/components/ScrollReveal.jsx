const ScrollReveal = ({ children, className = '', style = {}, id }) => (
  <div id={id} className={`scroll-reveal is-visible is-in-viewport ${className}`} style={style}>
    {children}
  </div>
);

export default ScrollReveal;
