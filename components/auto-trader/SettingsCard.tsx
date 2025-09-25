import React, { useState, useEffect } from 'react';
import { AutoTraderSettings } from '../../types';

interface SettingsCardProps {
  settings: AutoTraderSettings;
  onSettingsChange: (newSettings: AutoTraderSettings) => void;
  onReset?: () => void;
}

export const SettingsCard: React.FC<SettingsCardProps> = ({ settings, onSettingsChange, onReset }) => {
  const [capital, setCapital] = useState(settings.capital.toString());
  const [riskPercent, setRiskPercent] = useState(settings.riskPercent.toString());
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  const handleSave = () => {
    onSettingsChange({
      ...settings,
      capital: parseFloat(capital) || 0,
      riskPercent: parseFloat(riskPercent) || 0,
    });
  };
  
  const toggleIsActive = async () => {
    const newSettings = { ...settings, isActive: !settings.isActive };
    onSettingsChange(newSettings);
  };
  
  const handleReset = () => {
    if (onReset) {
      onReset();
      setShowResetConfirm(false);
    }
  };

  useEffect(() => {
    setCapital(settings.capital.toString());
    setRiskPercent(settings.riskPercent.toString());
  }, [settings]);

  return (
    <div className="bg-gray-800/50 border border-gray-700/50 rounded-lg shadow-lg">
      <div className="p-4 border-b border-gray-700/50 flex justify-between items-center">
        <h2 className="text-lg font-semibold text-white">Auto-Pilot Settings</h2>
        <button
          onClick={() => setShowResetConfirm(true)}
          className="text-red-400 hover:text-red-300 transition-colors p-1"
          title="Reset all data"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
            <path d="M21 3v5h-5" />
            <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
            <path d="M3 21v-5h5" />
          </svg>
        </button>
      </div>
      <div className="p-4 space-y-4">
        <div>
          <label htmlFor="capital" className="block text-sm font-medium text-gray-300 mb-1">Total Capital ($)</label>
          <input
            type="number"
            id="capital"
            value={capital}
            onChange={e => setCapital(e.target.value)}
            onBlur={handleSave}
            className="w-full bg-gray-900 border border-gray-600 rounded-md p-2 text-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            placeholder="e.g., 1000"
          />
        </div>
        <div>
          <label htmlFor="risk" className="block text-sm font-medium text-gray-300 mb-1">Investment per Trade (%)</label>
          <input
            type="number"
            id="risk"
            value={riskPercent}
            onChange={e => setRiskPercent(e.target.value)}
            onBlur={handleSave}
            className="w-full bg-gray-900 border border-gray-600 rounded-md p-2 text-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            placeholder="e.g., 10"
          />
        </div>
        <button
          onClick={toggleIsActive}
          className={`w-full font-bold py-3 px-4 rounded-md transition-all duration-300 text-lg flex items-center justify-center gap-2 ${
            settings.isActive 
              ? 'bg-red-600 hover:bg-red-700 text-white' 
              : 'bg-green-600 hover:bg-green-700 text-white'
          }`}
        >
          {settings.isActive ? 'DEACTIVATE BOT' : 'ACTIVATE BOT'}
          <span className={`w-3 h-3 rounded-full ${settings.isActive ? 'bg-white animate-pulse' : 'bg-white'}`}></span>
        </button>

        {/* Reset Confirmation Modal */}
        {showResetConfirm && (
          <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50" onClick={() => setShowResetConfirm(false)}>
            <div className="bg-gray-800 rounded-lg shadow-2xl p-6 w-full max-w-md border border-gray-700 relative" onClick={e => e.stopPropagation()}>
              <h3 className="text-xl font-bold mb-4 text-red-400">Reset All Data</h3>
              <p className="text-gray-300 mb-6">
                This will permanently delete all your alerts, trades, and settings. This action cannot be undone.
              </p>
              <div className="flex gap-4">
                <button
                  onClick={() => setShowResetConfirm(false)}
                  className="flex-1 px-4 py-2 bg-gray-600 hover:bg-gray-500 text-white rounded-md transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleReset}
                  className="flex-1 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-md transition-colors font-bold"
                >
                  Reset All
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
