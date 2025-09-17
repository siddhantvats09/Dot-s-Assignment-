"use client";
import { motion, AnimatePresence } from "framer-motion";
import { FaFile, FaFolder, FaPlay, FaDocker, FaLink } from "react-icons/fa";
import { FiExternalLink } from "react-icons/fi";
import Image from "next/image";

export default function SearchResult({ results, highlight }) {
  const getIcon = (item) => {
    switch (item.type) {
      case "person":
        return (
          <div className="relative ">
            <Image
              src={item.avatar || "/person.jpg"}
              alt={item.title}
              width={22}
              height={22}
              className="rounded-[2px] "
            />
            {item.subtitle?.includes("Active now") && (
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-white"></span>
            )}
          </div>
        );
      case "folder":
        return <FaFolder className="text-gray-500 text-[18px]" />;
      case "file":
        return <FaFile className="text-gray-500 text-[18px]" />;
      case "video":
        return <FaPlay className="text-gray-500 text-[18px]" />;
      default:
        return <FaDocker className="text-gray-400 text-[18px]" />;
    }
  };

  const highlightMatch = (text) => {
    if (!highlight) return text;
    const regex = new RegExp(`(${highlight})`, "gi");
    return text.split(regex).map((part, i) =>
      regex.test(part) ? (
        <span key={i} className="bg-[#fcdec4]">
          {part}
        </span>
      ) : (
        part
      )
    );
  };

  return (
    <div className="mt-3 divide-y divide-gray-200">
      <AnimatePresence>
        {results.map((item) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="flex items-center space-x-3 py-2 px-2 rounded-md hover:bg-gray-100 group"
          >
            <div className="flex-shrink-0">{getIcon(item)}</div>

            <div className="flex-1">
              <div className="text-sm font-medium text-black flex items-center">
                {highlightMatch(item.title)}
                {item.badge && (
                  <span className="ml-2 text-xs bg-gray-100 px-1.5 py-0.5 rounded text-gray-600">
                    {item.badge}
                  </span>
                )}
              </div>
              <div className="text-xs text-gray-500">{item.subtitle}</div>
            </div>

            <div className="hidden group-hover:flex items-center space-x-3">
              <FaLink className="text-gray-400 text-sm cursor-pointer hover:text-gray-600" />
              <button className="flex items-center text-xs text-gray-500 hover:text-gray-700">
                <FiExternalLink className="mr-1 text-sm" />
                New Tab
              </button>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
