import React, { useEffect, useState } from 'react';
import { Zap } from 'lucide-react';
import { resolveBundledAssetUrl } from '../utils/assetResolver';

interface BrandMarkProps {
  compact?: boolean;
  logoUrl?: string;
  alt?: string;
  onIconClick?: () => void;
  iconClickLabel?: string;
}

export const BrandMark: React.FC<BrandMarkProps> = ({
  compact = false,
  logoUrl,
  alt = 'Logotipo Nexus Delivery',
  onIconClick,
  iconClickLabel,
}) => {
  const resolvedLogoUrl = resolveBundledAssetUrl(logoUrl);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [resolvedLogoUrl]);

  const iconElement =
    resolvedLogoUrl && !imgError ? (
      <img
        src={resolvedLogoUrl}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className="w-9 h-9 max-[369px]:w-8 max-[369px]:h-8 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl object-cover border border-slate-700 bg-slate-800 shrink-0 shadow-lg shadow-orange-500/15"
      />
    ) : (
      <span
        className="w-9 h-9 max-[369px]:w-8 max-[369px]:h-8 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl bg-gradient-to-tr from-orange-500 via-amber-500 to-purple-600 flex items-center justify-center text-white shadow-lg shadow-orange-500/20 group-hover:scale-105 transition-transform duration-300 shrink-0"
        aria-hidden="true"
      >
        <Zap className="w-4 h-4 max-[369px]:w-3.5 max-[369px]:h-3.5 sm:w-5 sm:h-5 fill-current" />
      </span>
    );

  return (
    <span className="inline-flex items-center gap-2 max-[369px]:gap-1.5 sm:gap-3 whitespace-nowrap select-none group min-w-0 max-w-full">
      {onIconClick ? (
        <button
          type="button"
          onClick={onIconClick}
          aria-label={iconClickLabel ?? 'Voltar para o cardápio'}
          title={iconClickLabel ?? 'Voltar para o cardápio'}
          className="inline-flex shrink-0 rounded-xl sm:rounded-2xl focus-visible:outline-2 focus-visible:outline-orange-500 cursor-pointer active:scale-95 transition-transform"
        >
          {iconElement}
        </button>
      ) : (
        iconElement
      )}
      <span className="flex flex-col text-left min-w-0">
        <span className="font-display text-lg max-[369px]:text-base sm:text-2xl font-black tracking-tight text-white flex items-center gap-1.5 max-[369px]:gap-1 leading-none">
          <span>NEXUS</span>
          <span className="text-orange-400 font-extrabold text-[10px] max-[369px]:text-[9px] sm:text-[11px] uppercase tracking-widest max-[369px]:tracking-wider px-1.5 max-[369px]:px-1 py-0.5 rounded bg-orange-500/10 border border-orange-500/30">
            Delivery
          </span>
        </span>
        {!compact && (
          <span className="text-[11px] max-[369px]:text-[10px] sm:text-xs text-slate-400 font-medium mt-0.5 leading-none truncate">
            Sabor na velocidade da luz
          </span>
        )}
      </span>
    </span>
  );
};
