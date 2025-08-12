import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export const extractUUIDFromString = (url) => {
  return url.match(
    /^[0-9a-f]{8}-?[0-9a-f]{4}-?[1-5][0-9a-f]{3}-?[89ab][0-9a-f]{3}-?[0-9a-f]{12}$/i
  );
};

export const postToParent = (message) => {
  window.parent.postMessage(message, '*');
};

export const extractURLfromString = (url) => {
  return url.match(/https?:\/\/[^\s"<>]+/);
};

export const extractEmailsFromString = (text) => {
  return text.match(/([a-zA-Z0-9._-]+@[a-zA-Z0-9._-]+\.[a-zA-Z0-9_-]+)/gi);
};

export const getMonthName = (month) => {
  return month == 1
    ? 'Jan'
    : month == 2
    ? 'Feb'
    : month == 3
    ? 'Mar'
    : month == 4
    ? 'Apr'
    : month == 5
    ? 'May'
    : month == 6
    ? 'Jun'
    : month == 7
    ? 'Jul'
    : month == 8
    ? 'Aug'
    : month == 9
    ? 'Sep'
    : month == 10
    ? 'Oct'
    : month == 11
    ? 'Nov'
    : month == 12 && 'Dec';
};

/**
 * Play a sound with a reliable approach that works across browsers
 * @param {string} soundPath - Path to the sound file
 * @returns {Promise} - A promise that resolves when the sound has played
 */
export const playSound = (soundPath) => {
  return new Promise((resolve, reject) => {
    try {
      // Create a new audio context each time
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) {
        console.error('AudioContext not supported in this browser');
        reject('AudioContext not supported');
        return;
      }

      const audioContext = new AudioContext();

      // Fetch the audio file
      fetch(soundPath)
        .then((response) => response.arrayBuffer())
        .then((arrayBuffer) => audioContext.decodeAudioData(arrayBuffer))
        .then((audioBuffer) => {
          // Create a source node
          const source = audioContext.createBufferSource();
          source.buffer = audioBuffer;

          // Connect to the audio context destination
          source.connect(audioContext.destination);

          // Play the sound
          source.start(0);

          // Resolve the promise when the sound has finished playing
          source.onended = () => {
            resolve();
          };
        })
        .catch((error) => {
          console.error('Error loading sound:', error);
          reject(error);
        });
    } catch (error) {
      console.error('Error playing sound:', error);
      reject(error);
    }
  });
};
