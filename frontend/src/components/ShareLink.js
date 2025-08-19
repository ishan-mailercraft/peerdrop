import React from 'react';
import { QRCodeSVG } from 'qrcode.react';

const ShareLink = ({ link, showQR, onCopyLink, onToggleQR }) => {
  const shareViaWhatsApp = () => {
    const text = `I'm sharing a file with you via PeerDrop: ${link}`;
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(whatsappUrl, '_blank');
  };

  const shareViaEmail = () => {
    const subject = 'File shared via PeerDrop';
    const body = `I'm sharing a file with you via PeerDrop.\n\nClick this link to download: ${link}\n\nFiles are transferred directly between devices for maximum privacy.`;
    const mailtoUrl = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.open(mailtoUrl);
  };

  return (
    <div className="card">
      <h3 className="text-lg font-semibold text-white mb-4">
        Share Link
      </h3>
      
      <div className="space-y-4">
        {/* Link Display */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Generated Link
          </label>
          <div className="flex space-x-2">
            <input
              type="text"
              value={link}
              readOnly
              className="input-field font-mono text-sm"
            />
            <button
              onClick={onCopyLink}
              className="btn-primary whitespace-nowrap"
            >
              Copy
            </button>
          </div>
        </div>

        {/* QR Code */}
        <div>
          <button
            onClick={onToggleQR}
            className="btn-secondary mb-3"
          >
            {showQR ? 'Hide QR Code' : 'Show QR Code'}
          </button>
          
          {showQR && (
            <div className="flex justify-center p-4 bg-gray-800 rounded-lg border border-gray-600">
              <QRCodeSVG
                value={link}
                size={200}
                level="M"
                includeMargin={true}
                bgColor="#000000"
                fgColor="#ffffff"
              />
            </div>
          )}
        </div>

        {/* Share Options */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Share via
          </label>
          <div className="flex space-x-2">
            <button
              onClick={shareViaWhatsApp}
              className="flex-1 btn-success"
            >
              WhatsApp
            </button>
            <button
              onClick={shareViaEmail}
              className="flex-1 btn-secondary"
            >
              Email
            </button>
          </div>
        </div>

        {/* Security Notice */}
        <div className="bg-gray-800 border border-gray-600 rounded-lg p-4">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-white" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-white">
                Privacy & Security
              </h3>
              <div className="mt-2 text-sm text-gray-300">
                <p>
                  • Files are transferred directly between devices
                </p>
                <p>
                  • No files are stored on our servers
                </p>
                <p>
                  • Link expires when sender goes offline
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Instructions */}
        <div className="bg-gray-800 rounded-lg p-4 border border-gray-600">
          <h4 className="text-sm font-medium text-white mb-2">
            How to use this link:
          </h4>
          <ol className="text-sm text-gray-300 space-y-1 list-decimal list-inside">
            <li>Share this link with the person you want to send the file to</li>
            <li>They click the link and accept the file</li>
            <li>The file transfers directly between your devices</li>
            <li>No registration or account required</li>
          </ol>
        </div>
      </div>
    </div>
  );
};

export default ShareLink;
