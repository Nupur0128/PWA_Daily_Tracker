import { useState, useEffect } from 'react';
import { Download, X, Smartphone, Monitor, Tablet } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const InstallButton = () => {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [showPopup, setShowPopup] = useState(false);
  const [isInstalled, setIsInstalled] = useState(false);

  useEffect(() => {
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };

    const handleAppInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);

    // Check if already installed
    if (window.matchMedia('(display-mode: standalone)').matches) {
      setIsInstalled(true);
    }

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setIsInstalled(true);
      }
      setDeferredPrompt(null);
    } else {
      setShowPopup(true);
    }
  };

  if (isInstalled) return null;

  return (
    <>
      <motion.button
        onClick={handleInstallClick}
        className="flex items-center gap-2 px-4 py-2 bg-pink-500 text-white rounded-lg hover:bg-pink-600 transition-colors text-sm font-medium"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <Download size={16} />
        Install App
      </motion.button>

      <AnimatePresence>
        {showPopup && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
            onClick={() => setShowPopup(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-lg p-6 max-w-md w-full max-h-[80vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Install TaskTrack</h3>
                <button
                  onClick={() => setShowPopup(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Smartphone className="text-pink-500 mt-1" size={20} />
                  <div>
                    <h4 className="font-medium text-gray-900">Mobile (Android)</h4>
                    <p className="text-sm text-gray-600">Tap the menu (⋮) → "Add to Home screen"</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Smartphone className="text-pink-500 mt-1" size={20} />
                  <div>
                    <h4 className="font-medium text-gray-900">Mobile (iOS)</h4>
                    <p className="text-sm text-gray-600">Tap Share (□↗) → "Add to Home Screen"</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Monitor className="text-pink-500 mt-1" size={20} />
                  <div>
                    <h4 className="font-medium text-gray-900">Desktop (Chrome)</h4>
                    <p className="text-sm text-gray-600">Click the install icon (⊞) in the address bar</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Tablet className="text-pink-500 mt-1" size={20} />
                  <div>
                    <h4 className="font-medium text-gray-900">Other Browsers</h4>
                    <p className="text-sm text-gray-600">Look for "Install" or "Add to Home Screen" in browser menu</p>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setShowPopup(false)}
                className="w-full mt-6 px-4 py-2 bg-pink-500 text-white rounded-lg hover:bg-pink-600 transition-colors"
              >
                Got it!
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default InstallButton;