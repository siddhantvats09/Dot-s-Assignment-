"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiSettings, FiUsers, FiFileText, FiLayers } from "react-icons/fi"; // icons

export default function Tab({ active, setActive, tabs }) {
  const [showSettings, setShowSettings] = useState(false);
  const [visibleTabs, setVisibleTabs] = useState(
    tabs.reduce((acc, tab) => ({ ...acc, [tab.key]: true }), {})
  );

  const toggleTab = (key) => {
    setVisibleTabs((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const getIcon = (key, size = 14) => {
    switch (key) {
      case "all":
        return <FiLayers size={size} className="mr-1" />;
      case "files":
        return <FiFileText size={size} className="mr-1" />;
      case "people":
        return <FiUsers size={size} className="mr-1" />;
      default:
        return null;
    }
  };

  return (
    <div className="relative border-b border-gray-200 flex flex-col sm:flex-row sm:items-center sm:justify-between">
  
      <div className="flex flex-wrap sm:flex-nowrap space-x-4 sm:space-x-6">
        {tabs.map(
          (tab) =>
            visibleTabs[tab.key] && (
              <button
                key={tab.key}
                onClick={() => setActive(tab.key)}
                className={`relative pb-2 text-sm font-medium flex items-center ${
                  active === tab.key
                    ? "text-black"
                    : "text-gray-500 hover:text-black"
                }`}
              >
                {getIcon(tab.key, 14)}
                {tab.label}
                <span className="ml-1 text-xs bg-gray-100 px-1.5 py-0.5 rounded">
                  {tab.count}
                </span>

                {active === tab.key && (
                  <motion.div
                    layoutId="underline"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-black rounded"
                  />
                )}
              </button>
            )
        )}
      </div>

      <div className="relative mt-2 sm:mt-0 self-end sm:self-auto">
        <button
          onClick={() => setShowSettings((prev) => !prev)}
          className="p-2 rounded-full hover:bg-gray-100"
        >
          <FiSettings className="text-gray-600" size={18} />
        </button>

        <AnimatePresence>
          {showSettings && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="absolute right-0 mt-2 w-44 bg-white shadow-lg rounded-lg border border-gray-100 p-3 z-10"
            >
              {tabs.map((tab) => (
                <div
                  key={tab.key}
                  className="flex items-center justify-between py-1 text-sm"
                >
                  <div className="flex items-center text-gray-800 space-x-2">
                    {getIcon(tab.key, 14)}
                    <span>{tab.label}</span>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={visibleTabs[tab.key]}
                      onChange={() => toggleTab(tab.key)}
                      className="sr-only peer"
                    />
                    <div className="w-9 h-5 bg-gray-200 peer-checked:bg-black rounded-full peer transition-colors"></div>
                    <div className="absolute left-0.5 top-0.5 w-4 h-4 bg-white rounded-full shadow peer-checked:translate-x-4 transition-transform"></div>
                  </label>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
