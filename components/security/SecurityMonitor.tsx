'use client';

import React, { useState, useEffect } from 'react';
import { Shield, Eye, Copy, ArrowRightLeft, AlertTriangle, X, Clock, ChevronDown, ChevronUp } from 'lucide-react';

interface SecurityEvent {
  id: string;
  type: 'copy' | 'paste' | 'tab-switch' | 'context-menu';
  timestamp: Date;
  description: string;
}

interface SecurityMonitorProps {
  enabled?: boolean;
  preventCopy?: boolean;
  preventPaste?: boolean;
  preventTabSwitch?: boolean;
  preventContextMenu?: boolean;
  onViolation?: (event: SecurityEvent) => void;
}

export default function SecurityMonitor({
  enabled = true,
  preventCopy = true,
  preventPaste = true,
  preventTabSwitch = true,
  preventContextMenu = true,
  onViolation
}: SecurityMonitorProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [violations, setViolations] = useState<SecurityEvent[]>([]);
  const [isVisible, setIsVisible] = useState(true);

  const addViolation = (type: SecurityEvent['type'], description: string) => {
    const event: SecurityEvent = {
      id: `${Date.now()}-${Math.random()}`,
      type,
      timestamp: new Date(),
      description
    };
    
    setViolations(prev => [event, ...prev].slice(0, 50)); // Keep last 50 events
    onViolation?.(event);
  };

  useEffect(() => {
    if (!enabled) return;

    // Prevent Copy
    const handleCopy = (e: ClipboardEvent) => {
      if (preventCopy) {
        e.preventDefault();
        addViolation('copy', 'Attempted to copy content');
        
        // Show notification
        const notification = document.createElement('div');
        notification.className = 'fixed top-20 right-6 bg-red-500 text-white px-4 py-3 rounded-lg shadow-lg z-50 animate-slide-in';
        notification.innerHTML = `
          <div class="flex items-center space-x-2">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
            </svg>
            <span>Copy action blocked</span>
          </div>
        `;
        document.body.appendChild(notification);
        setTimeout(() => notification.remove(), 3000);
      }
    };

    // Prevent Paste
    const handlePaste = (e: ClipboardEvent) => {
      if (preventPaste) {
        e.preventDefault();
        addViolation('paste', 'Attempted to paste content');
        
        const notification = document.createElement('div');
        notification.className = 'fixed top-20 right-6 bg-red-500 text-white px-4 py-3 rounded-lg shadow-lg z-50 animate-slide-in';
        notification.innerHTML = `
          <div class="flex items-center space-x-2">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
            </svg>
            <span>Paste action blocked</span>
          </div>
        `;
        document.body.appendChild(notification);
        setTimeout(() => notification.remove(), 3000);
      }
    };

    // Prevent Context Menu (Right Click)
    const handleContextMenu = (e: MouseEvent) => {
      if (preventContextMenu) {
        e.preventDefault();
        addViolation('context-menu', 'Attempted to open context menu');
      }
    };

    // Detect Tab Switch
    const handleVisibilityChange = () => {
      if (preventTabSwitch && document.hidden) {
        addViolation('tab-switch', 'Switched away from tab');
      }
    };

    const handleBlur = () => {
      if (preventTabSwitch) {
        addViolation('tab-switch', 'Window lost focus');
      }
    };

    // Add event listeners
    document.addEventListener('copy', handleCopy);
    document.addEventListener('paste', handlePaste);
    document.addEventListener('contextmenu', handleContextMenu);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('blur', handleBlur);

    // Cleanup
    return () => {
      document.removeEventListener('copy', handleCopy);
      document.removeEventListener('paste', handlePaste);
      document.removeEventListener('contextmenu', handleContextMenu);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('blur', handleBlur);
    };
  }, [enabled, preventCopy, preventPaste, preventTabSwitch, preventContextMenu]);

  if (!enabled) return null;

  const getViolationIcon = (type: SecurityEvent['type']) => {
    switch (type) {
      case 'copy':
        return <Copy className="h-4 w-4" />;
      case 'paste':
        return <Copy className="h-4 w-4 rotate-180" />;
      case 'tab-switch':
        return <ArrowRightLeft className="h-4 w-4" />;
      case 'context-menu':
        return <AlertTriangle className="h-4 w-4" />;
      default:
        return <Shield className="h-4 w-4" />;
    }
  };

  const getViolationColor = (type: SecurityEvent['type']) => {
    switch (type) {
      case 'copy':
      case 'paste':
        return 'text-yellow-400 bg-yellow-500/10 border-yellow-500/30';
      case 'tab-switch':
        return 'text-red-400 bg-red-500/10 border-red-500/30';
      case 'context-menu':
        return 'text-orange-400 bg-orange-500/10 border-orange-500/30';
      default:
        return 'text-gray-400 bg-gray-500/10 border-gray-500/30';
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <>
      {/* Security Overlay Button */}
      <div className="fixed top-20 right-6 z-40">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className={`relative p-3 rounded-xl shadow-lg transition-all duration-300 ${
            violations.length > 0
              ? 'bg-gradient-to-br from-red-500/20 to-orange-500/20 border-2 border-red-500/50 animate-pulse-slow'
              : 'bg-gradient-to-br from-accent-crimson/20 to-primary-darkRed/20 border-2 border-accent-crimson/30'
          } hover:scale-105`}
        >
          <Shield className={`h-6 w-6 ${violations.length > 0 ? 'text-red-400' : 'text-accent-crimson'}`} />
          
          {/* Violation Badge */}
          {violations.length > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full h-6 w-6 flex items-center justify-center animate-bounce">
              {violations.length}
            </span>
          )}
        </button>
      </div>

      {/* Expanded Panel */}
      {isExpanded && (
        <div className="fixed top-36 right-6 w-96 max-h-[70vh] bg-neutral-darkGray border border-neutral-mediumGray/30 rounded-xl shadow-2xl z-40 overflow-hidden animate-slide-in">
          {/* Header */}
          <div className="bg-gradient-to-r from-accent-crimson/10 to-primary-darkRed/10 border-b border-neutral-mediumGray/30 p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-accent-crimson/20 rounded-lg border border-accent-crimson/30">
                  <Shield className="h-5 w-5 text-accent-crimson" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">Security Monitor</h3>
                  <p className="text-xs text-gray-400">Active protection enabled</p>
                </div>
              </div>
              <button
                onClick={() => setIsExpanded(false)}
                className="p-1 hover:bg-neutral-mediumGray rounded-lg transition-colors"
              >
                <X className="h-5 w-5 text-gray-400" />
              </button>
            </div>

            {/* Active Protections */}
            <div className="grid grid-cols-2 gap-2">
              {preventCopy && (
                <div className="flex items-center space-x-2 text-xs text-green-400 bg-green-500/10 px-2 py-1 rounded border border-green-500/20">
                  <Copy className="h-3 w-3" />
                  <span>Copy Block</span>
                </div>
              )}
              {preventPaste && (
                <div className="flex items-center space-x-2 text-xs text-green-400 bg-green-500/10 px-2 py-1 rounded border border-green-500/20">
                  <Copy className="h-3 w-3 rotate-180" />
                  <span>Paste Block</span>
                </div>
              )}
              {preventTabSwitch && (
                <div className="flex items-center space-x-2 text-xs text-green-400 bg-green-500/10 px-2 py-1 rounded border border-green-500/20">
                  <ArrowRightLeft className="h-3 w-3" />
                  <span>Tab Monitor</span>
                </div>
              )}
              {preventContextMenu && (
                <div className="flex items-center space-x-2 text-xs text-green-400 bg-green-500/10 px-2 py-1 rounded border border-green-500/20">
                  <Eye className="h-3 w-3" />
                  <span>Right-Click Block</span>
                </div>
              )}
            </div>
          </div>

          {/* Violations List */}
          <div className="overflow-y-auto max-h-[50vh]">
            {violations.length === 0 ? (
              <div className="p-8 text-center">
                <Shield className="h-12 w-12 text-green-400 mx-auto mb-3 opacity-50" />
                <p className="text-gray-400 text-sm">No security violations detected</p>
                <p className="text-gray-500 text-xs mt-1">All protections are active</p>
              </div>
            ) : (
              <div className="p-3 space-y-2">
                {violations.map((violation) => (
                  <div
                    key={violation.id}
                    className={`p-3 rounded-lg border ${getViolationColor(violation.type)} transition-all hover:scale-[1.02]`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        {getViolationIcon(violation.type)}
                        <span className="font-semibold text-sm capitalize">
                          {violation.type.replace('-', ' ')}
                        </span>
                      </div>
                      <div className="flex items-center space-x-1 text-xs opacity-75">
                        <Clock className="h-3 w-3" />
                        <span>{formatTime(violation.timestamp)}</span>
                      </div>
                    </div>
                    <p className="text-xs opacity-90 ml-6">{violation.description}</p>
                    <p className="text-xs opacity-60 ml-6 mt-1">{formatDate(violation.timestamp)}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer Stats */}
          {violations.length > 0 && (
            <div className="border-t border-white/10 p-3 bg-primary-black/50">
              <div className="grid grid-cols-4 gap-2 text-center">
                <div>
                  <p className="text-xs text-gray-400">Total</p>
                  <p className="text-lg font-bold text-white">{violations.length}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400">Copy</p>
                  <p className="text-lg font-bold text-yellow-400">
                    {violations.filter(v => v.type === 'copy' || v.type === 'paste').length}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-400">Switches</p>
                  <p className="text-lg font-bold text-red-400">
                    {violations.filter(v => v.type === 'tab-switch').length}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-400">Other</p>
                  <p className="text-lg font-bold text-orange-400">
                    {violations.filter(v => v.type === 'context-menu').length}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Custom Animation Styles */}
      <style jsx>{`
        @keyframes slide-in {
          from {
            opacity: 0;
            transform: translateX(100%);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes pulse-slow {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.7;
          }
        }

        .animate-slide-in {
          animation: slide-in 0.3s ease-out;
        }

        .animate-pulse-slow {
          animation: pulse-slow 2s ease-in-out infinite;
        }
      `}</style>
    </>
  );
}
