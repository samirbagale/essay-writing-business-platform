function getSevenAMToday() {
  const now = new Date();
  const sevenAM = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate(),
    7, // Hours
    0, // Minutes
    0, // Seconds
    0 // Milliseconds
  );
  return sevenAM;
}

export default getSevenAMToday;
