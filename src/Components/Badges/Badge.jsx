export default function Badge({ children, shape, badgeColor, fontColor }) {
  const badgeStyle = {
    backgroundColor: `#${badgeColor}`,
    color: `#${fontColor}`,
    borderRadius: !shape ? null : shape === 'square' ? 4 : 12
  };

  return (
    <div className="badge-details">
    <button style={badgeStyle}>{children}</button>
    </div>
  )
}