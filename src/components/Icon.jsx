export default function Icon({ name, className = '' }) {
  const family = name === 'whatsapp' ? 'fab' : 'fas'
  return <i className={`${family} fa-${name} fa-fw ${className}`} aria-hidden="true" />
}
