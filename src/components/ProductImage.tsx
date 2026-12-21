import { useState } from 'react';
import { Product } from '../types/product';
const SHAPES = {
  leg: 'M38 8H62L60 70Q65 110 58 140Q56 150 66 153Q71 157 56 157H40Q33 157 40 140Q36 100 40 70Z',
  pantyhose: 'M24 8H76L73 42L67 150Q66 157 56 157H52L50 52L48 157H44Q34 157 34 150L27 42Z',
  garment: 'M26 20Q50 4 74 20L84 62L72 72V142H28V72L16 62Z',
  sleeve: 'M32 8H68L65 56Q71 104 62 152H38Q29 104 35 56Z',
  sheet: 'M24 36H76Q84 36 84 44V122Q84 130 76 130H24Q16 130 16 122V44Q16 36 24 36Z'
};
interface Props { product: Product; color?: string; index?: number; className?: string }
export default function ProductImage({ product, color, index = 0, className = '' }: Props) {
  const [broken, setBroken] = useState(false);
  const src = product.images?.[index];
  if (src && !broken) return <img src={src} alt={product.name} loading="lazy" onError={() => setBroken(true)} className={`h-full w-full object-cover ${className}`} />;
  const hex = color || product.colors[0].hex; const id = `g-${product.id}-${index}`;
  const bg = ['#E8EDF5', '#F5F7FB', '#D3DCEA', '#EFF3F9'][index % 4];
  return (
    <div role="img" aria-label={product.name} className={`flex h-full w-full items-center justify-center ${className}`} style={{ background: bg }}>
      <svg viewBox="0 0 100 165" className="h-4/5 drop-shadow-[0_14px_16px_rgba(27,47,75,.22)]">
        <defs><linearGradient id={id} x1="0" x2="1"><stop offset="0" stopColor={hex} /><stop offset=".55" stopColor={hex} stopOpacity=".82" /><stop offset="1" stopColor="#000" stopOpacity=".18" /></linearGradient></defs>
        <path d={SHAPES[product.shape]} fill={`url(#${id})`} />
        {product.shape === 'leg' && <path d="M38 8H62V16H38Z" fill="#1B2F4B" opacity=".35" />}
        {product.shape === 'pantyhose' && <path d="M24 8H76V16H24Z" fill="#1B2F4B" opacity=".35" />}
      </svg>
    </div>
  );
}
