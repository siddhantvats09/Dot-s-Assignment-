"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SearchResult from "../../components/SearchResult";
import SearchBar from "../../components/SearchBar";
import Tab from "../../components/Tab";

import { FaDownload } from "react-icons/fa";
import data from "../../data/results.json";

export default function Home() {
  const [query, setQuery] = useState("");
  const [activeTab, setActiveTab] = useState("all");

  const tabs = [
    { key: "all", label: "All", count: data.length },
    {
      key: "files",
      label: "Files",
      count: data.filter((d) => d.type !== "person").length,
    },
    {
      key: "people",
      label: "People",
      count: data.filter((d) => d.type === "person").length,
    },
  ];

  const filteredResults = data
    .filter((item) => item.title.toLowerCase().includes(query.toLowerCase()))
    .filter((item) => {
      if (activeTab === "all") return true;
      if (activeTab === "files") return item.type !== "person";
      if (activeTab === "people") return item.type === "person";
      return true;
    });

  return (
    <main className="min-h-screen flex flex-col items-center justify-start bg-gray-500 p-4 sm:p-6">
   
      <motion.nav
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="w-full bg-white rounded-[10px] shadow-md px-2 sm:px-6 py-3 flex flex-row items-start sm:items-center justify-between gap-3 sm:gap-0"
      >
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-sm sm:text-base font-medium text-gray-700"
        >
          Assignment by <span className="font-semibold">Siddhant Vats</span>
        </motion.p>

        <motion.a
          href="/Siddhant_CV.pdf"
          download
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="inline-flex items-center px-2 sm:px-4 py-2 rounded-lg bg-blue-500 text-white text-xs sm:text-sm font-medium shadow hover:bg-blue-600 transition-colors"
        >
          <FaDownload className="mr-2" />
          Download CV
        </motion.a>
      </motion.nav>

      <div className="w-full max-w-xl bg-white rounded-2xl p-4 shadow-lg mt-6">
        <SearchBar query={query} setQuery={setQuery} />

        <AnimatePresence>
          {query && (
            <motion.div
              key="results"
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="mt-3"
            >
              <Tab active={activeTab} setActive={setActiveTab} tabs={tabs} />
              <SearchResult results={filteredResults} highlight={query} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}
