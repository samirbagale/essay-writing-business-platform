export function optimizeApi(data, d) {
  let timer;
  return (function (...args) {
    timer = setTimeout(() => {
      data();
    }, d);
    return () => clearTimeout(timer);
  })();
}
