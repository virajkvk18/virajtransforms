export default function TrainerImage({ src, alt, className = '', priority = false }) {
  return <div className={`trainer-image ${className}`}>
    <img src={src} alt={alt} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined} decoding="async" />
  </div>
}
