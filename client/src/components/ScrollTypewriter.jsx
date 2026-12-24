const ScrollTypewriter = ({ text, as: Tag = 'span', className = '' }) => (
  <Tag className={`${className} scroll-typewriter`}>
    {text}
  </Tag>
);

export default ScrollTypewriter;
