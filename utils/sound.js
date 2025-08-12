// Simple sound utility for notifications
// Play a notification sound
export const playNotification = () => {
  try {
    const audio = new Audio('/sounds/notification.mp3');
    audio.volume = 1.0;

    // Handle the Promise properly
    audio.play().catch((err) => {
      console.log('Notification sound blocked:', err.message);
      // Silently fail - don't crash the app
    });

    return true;
  } catch (err) {
    console.log('Error creating audio:', err.message);
    return false;
  }
};

// Initialize sound (needed for backwards compatibility)
export const initSound = () => {};

// Unlock audio on first user interaction
export const unlockAudio = () => {
  try {
    const audio = new Audio('/sounds/notification.mp3');
    audio.volume = 0.01;
    audio
      .play()
      .then(() => audio.pause())
      .catch(() => {});
  } catch (err) {}
};
