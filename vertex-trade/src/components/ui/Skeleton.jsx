export default function Skeleton({ width = '100%', height = 18, radius = 6, className = '' }) {
  return (
    <div
      className={`skeleton ${className}`}
      style={{ width, height, borderRadius: radius }}
    />
  )
}
