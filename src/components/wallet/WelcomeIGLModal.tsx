import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Coins, Gift, ShoppingBag, Zap } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface WelcomeIGLModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const WelcomeIGLModal: React.FC<WelcomeIGLModalProps> = ({ isOpen, onClose }) => {
  const { t } = useTranslation();

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <div className="flex justify-center mb-4">
            <div className="h-20 w-20 rounded-full bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center">
              <Gift className="h-10 w-10 text-white" />
            </div>
          </div>
          <DialogTitle className="text-center text-2xl">
            {t('wallet.welcome.title')}
          </DialogTitle>
          <DialogDescription className="text-center text-base">
            {t('wallet.welcome.subtitle')}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="bg-gradient-to-r from-primary/10 to-purple-100 dark:from-primary/20 dark:to-purple-900/20 p-4 rounded-lg">
            <h4 className="font-semibold mb-3 text-foreground">{t('wallet.welcome.whatCanYouDo')}</h4>
            
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                  <Coins className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-sm text-foreground">{t('wallet.welcome.licenseIP')}</p>
                  <p className="text-xs text-muted-foreground">{t('wallet.welcome.licenseIPDesc')}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                  <ShoppingBag className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-sm text-foreground">{t('wallet.welcome.tradeExchange')}</p>
                  <p className="text-xs text-muted-foreground">{t('wallet.welcome.tradeExchangeDesc')}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                  <Zap className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-sm text-foreground">{t('wallet.welcome.stakeEarn')}</p>
                  <p className="text-xs text-muted-foreground">{t('wallet.welcome.stakeEarnDesc')}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center text-sm text-muted-foreground">
            {t('wallet.welcome.visitWallet')}
          </div>
        </div>

        <Button onClick={onClose} className="w-full bg-gradient-to-r from-primary to-purple-600 hover:opacity-90">
          {t('wallet.welcome.getStarted')}
        </Button>
      </DialogContent>
    </Dialog>
  );
};

export default WelcomeIGLModal;
