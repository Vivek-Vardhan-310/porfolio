"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface TypewriterTextProps {
  words: string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseDuration?: number;
}

export function TypewriterText({
  words,
  typingSpeed = 80,
  deletingSpeed = 50,
  pauseDuration = 2000,
}: TypewriterTextProps) {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  const tick = useCallback(() => {
    const fullWord = words[currentWordIndex];

    if (isDeleting) {
      setCurrentText((prev) => prev.substring(0, prev.length - 1));
      if (currentText === "") {
        setIsDeleting(false);
        setCurrentWordIndex((prev) => (prev + 1) % words.length);
      }
    } else {
      setCurrentText(fullWord.substring(0, currentText.length + 1));
    }
  }, [currentText, currentWordIndex, isDeleting, words]);

  useEffect(() => {
    const fullWord = words[currentWordIndex];
    let timeout: NodeJS.Timeout;

    if (!isDeleting && currentText === fullWord) {
      timeout = setTimeout(() => setIsDeleting(true), pauseDuration);
    } else {
      timeout = setTimeout(tick, isDeleting ? deletingSpeed : typingSpeed);
    }

    return () => clearTimeout(timeout);
  }, [currentText, isDeleting, tick, typingSpeed, deletingSpeed, pauseDuration, words, currentWordIndex]);

  return (
    <span className="inline-flex items-center">
      <AnimatePresence mode="wait">
        <motion.span
          key={currentText}
          className="gradient-text font-bold"
          initial={{ opacity: 0.8 }}
          animate={{ opacity: 1 }}
        >
          {currentText}
        </motion.span>
      </AnimatePresence>
      <span className="typing-cursor ml-0.5" />
    </span>
  );
}
