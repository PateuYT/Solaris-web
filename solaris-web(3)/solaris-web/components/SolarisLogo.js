export default function SolarisLogo({ size = 36 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none"
      style={{ filter:'drop-shadow(0 0 12px rgba(155,126,248,.45))' }}>
      <ellipse cx="60" cy="65" rx="30" ry="30" fill="#9b7ef8" opacity=".85"/>
      <ellipse cx="60" cy="57" rx="23" ry="13" fill="#c4b5fd" opacity=".5"/>
      <ellipse cx="60" cy="65" rx="55" ry="15" fill="none" stroke="#b69fff" strokeWidth="5" opacity=".6"/>
      <ellipse cx="60" cy="65" rx="55" ry="15" fill="none" stroke="#7c5cdb" strokeWidth="2" opacity=".3"/>
    </svg>
  )
}
