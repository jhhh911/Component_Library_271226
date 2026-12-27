export default function Badge({ children, shape, color }) {
  return (
    <div className="badge-details">
    <button>{children}</button>
    </div>
  )
}