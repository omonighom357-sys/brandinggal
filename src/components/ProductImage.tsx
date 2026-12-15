import React, { useState } from 'react';
import { Package } from 'lucide-react';

interface ProductImageProps {
  src: string;
  alt: string;
  title?: string;
  className?: string;
  imgClassName?: string;
  cropPhoneChrome?: boolean;
  priority?: boolean;
}

export const ProductImage: React.FC<ProductImageProps> = ({
  src,
  alt,
  title,
  className = '',
  imgClassName = '',
  cropPhoneChrome = false,
  priority = false,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#EFEAE0] text-[#5C5A55] p-6 text-center ${className}`}
      >
        <Package className="w-7 h-7 mb-2 text-[#E04D1C]" strokeWidth={1.5} />
        <span className="text-xs font-medium text-[#141413]">{title || alt}</span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-white ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
        onError={() => setHasError(true)}
        className={`w-full h-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          cropPhoneChrome ? 'scale-[1.15]' : ''
        } ${imgClassName}`}
      />
    </div>
  );
};
