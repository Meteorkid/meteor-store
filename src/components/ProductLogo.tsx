import Image from 'next/image';

export default function ProductLogo({ src, size = 40 }: { src?: string; size?: number }) {
  if (!src) return null;

  return (
    <Image
      src={src}
      alt=""
      width={size}
      height={size}
      unoptimized
      data-product-logo=""
      className="block shrink-0 object-contain"
    />
  );
}
