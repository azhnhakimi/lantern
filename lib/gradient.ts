export const generateGradient = () => {
  const color1 =
    "#" +
    Math.floor(Math.random() * 16777215)
      .toString(16)
      .padStart(6, "0");
  const color2 =
    "#" +
    Math.floor(Math.random() * 16777215)
      .toString(16)
      .padStart(6, "0");

  return {
    colors: [color1, color2] as const, // 👈 important
    start: { x: 0, y: 0 },
    end: { x: 1, y: 1 },
  };
};
