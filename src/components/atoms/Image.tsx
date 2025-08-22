import { memo, type CSSProperties } from 'react'

interface ImageProps {
  src: string
  alt: string
  className?: string
  style?: CSSProperties
  onLoad?: () => void
  onError?: () => void
}

/**
 * Image atom component
 */
export const Image = memo<ImageProps>(({
  src,
  alt,
  className = '',
  style,
  onLoad,
  onError
}) => {
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      style={style}
      onLoad={onLoad}
      onError={onError}
      loading="eager"
      decoding="async"
    />
  )
})

Image.displayName = 'Image'