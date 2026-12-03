import { useEffect, useState } from 'react';

/**
 * Cycles through an array of strings with smooth typing and erasing animation.
 */
export function useTypewriter(words, { typeSpeed = 68, deleteSpeed = 38, pauseMs = 1700, disabled = false } = {}) {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState(() => (disabled ? words[0] || '' : ''));
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (!words || words.length === 0) return undefined;
    if (disabled) {
      setText(words[0]);
      return undefined;
    }

    const currentWord = words[wordIndex % words.length];

    let delay = isDeleting ? deleteSpeed : typeSpeed;

    if (!isDeleting && text === currentWord) {
      delay = pauseMs;
    } else if (isDeleting && text === '') {
      delay = 280;
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting && text === currentWord) {
        setIsDeleting(true);
      } else if (isDeleting && text === '') {
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % words.length);
      } else if (isDeleting) {
        setText(currentWord.slice(0, text.length - 1));
      } else {
        setText(currentWord.slice(0, text.length + 1));
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [words, wordIndex, text, isDeleting, typeSpeed, deleteSpeed, pauseMs, disabled]);

  return text;
}

