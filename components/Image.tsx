import NextImage, { ImageProps } from 'next/image'

const basePath = process.env.BASE_PATH || ''

const Image = ({ src, alt, ...rest }: ImageProps) => {
  const resolvedSrc =
    typeof src === 'string' && src.startsWith('/') && basePath && !src.startsWith(basePath)
      ? `${basePath}${src}`
      : src

  return <NextImage src={resolvedSrc} alt={alt} {...rest} />
}

export default Image
