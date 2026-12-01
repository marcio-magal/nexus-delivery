import React, { useEffect, useState } from 'react';
import { Download, Monitor, Share, Smartphone, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import {
  popNexusRouteIfActive,
  pushNexusRoute,
  subscribeAppHistory,
} from '../utils/appHistory';

interface PWAInstallButtonProps {
  variant?: 'hero' | 'header';
  appName?: string;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  variant = 'hero',
  appName = 'Nexus Delivery',
}) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [guideOpen, setGuideOpen] = useState(false);

  const closeGuide = () => {
    setGuideOpen(false);
    popNexusRouteIfActive('pwa-guide');
  };

  useEffect(() => {
    if (!guideOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeGuide();
      }
    };
    const unsubscribeHistory = subscribeAppHistory((route) => {
      if (route !== 'pwa-guide') {
        setGuideOpen(false);
      }
    });
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      unsubscribeHistory();
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [guideOpen]);

  // Se o app já estiver rodando instalado (standalone), oculta o botão
  if (isInstalled) {
    return null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      const accepted = await install();
      if (!accepted) return;
      return;
    }
    pushNexusRoute('pwa-guide');
    setGuideOpen(true);
  };

  return (
    <>
      {variant === 'header' ? (
        <button
          type="button"
          onClick={() => void handleClick()}
          aria-label={`Instalar aplicativo ${appName}`}
          className="inline-flex min-h-[40px] sm:min-h-[44px] items-center gap-1.5 sm:gap-2 px-2.5 max-[369px]:px-2 max-[369px]:gap-1 sm:px-3.5 py-2 rounded-xl border border-orange-500/40 bg-orange-500/15 hover:bg-orange-500/25 text-orange-200 hover:text-white text-xs sm:text-sm font-semibold transition-all whitespace-nowrap shrink-0 active:scale-95"
        >
          <Download className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-orange-400 shrink-0" aria-hidden="true" />
          <span className="sm:hidden">Instalar</span>
          <span className="hidden sm:inline">Instalar App</span>
        </button>
      ) : (
        <button
          type="button"
          onClick={() => void handleClick()}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-orange-500/45 bg-orange-500/15 hover:bg-orange-500/25 text-orange-200 hover:text-white text-xs sm:text-sm font-semibold transition-all shadow-md shadow-orange-500/10 active:scale-95 whitespace-nowrap"
        >
          <Smartphone className="w-4 h-4 text-orange-400 shrink-0 md:hidden" aria-hidden="true" />
          <Monitor className="hidden md:block w-4 h-4 text-orange-400 shrink-0" aria-hidden="true" />
          <span className="md:hidden">Instalar App no Celular</span>
          <span className="hidden md:inline">Instalar App no Computador</span>
        </button>
      )}

      {guideOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/80 backdrop-blur-md p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pwa-guide-title"
        >
          <div className="w-full sm:max-w-md bg-slate-900 rounded-t-3xl sm:rounded-3xl border border-slate-700 p-5 sm:p-6 shadow-2xl space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-orange-500/15 border border-orange-500/30 text-orange-400 flex items-center justify-center shrink-0">
                  {isIOS ? (
                    <Share className="w-5 h-5" aria-hidden="true" />
                  ) : (
                    <Download className="w-5 h-5" aria-hidden="true" />
                  )}
                </div>
                <div>
                  <h3
                    id="pwa-guide-title"
                    className="font-display font-bold text-lg text-white"
                  >
                    Instalar {appName}
                  </h3>
                  <p className="text-xs text-slate-400">
                    Acesse o cardápio direto da tela inicial
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={closeGuide}
                aria-label="Fechar instruções de instalação"
                className="min-w-[44px] min-h-[44px] -mr-2 -mt-2 rounded-xl flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {isIOS ? (
              <ol className="space-y-2.5 text-sm text-slate-300 bg-slate-800/60 border border-slate-700/60 rounded-2xl p-4 list-decimal list-inside">
                <li>
                  Toque no botão <strong className="text-white">Compartilhar</strong> na barra do
                  Safari (ícone de quadrado com seta para cima).
                </li>
                <li>
                  Role as opções e toque em{' '}
                  <strong className="text-white">Adicionar à Tela de Início</strong>.
                </li>
                <li>
                  Confirme em <strong className="text-white">Adicionar</strong> no canto superior.
                </li>
              </ol>
            ) : (
              <div className="space-y-2.5 text-sm text-slate-300 bg-slate-800/60 border border-slate-700/60 rounded-2xl p-4">
                <p>
                  Seu navegador ainda não liberou o atalho automático nesta janela, mas você pode
                  instalar em segundos:
                </p>
                <ol className="space-y-1.5 list-decimal list-inside">
                  <li>
                    Abra o menu do navegador (ícone <strong className="text-white">⋮</strong> ou
                    barra de endereço).
                  </li>
                  <li>
                    Toque em <strong className="text-white">Instalar aplicativo</strong> ou{' '}
                    <strong className="text-white">Adicionar à tela inicial</strong>.
                  </li>
                </ol>
              </div>
            )}

            <button
              type="button"
              onClick={closeGuide}
              className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white text-sm font-semibold transition-all"
            >
              Entendi
            </button>
          </div>
        </div>
      )}
    </>
  );
};
