const HIGH = 2;
const LOW = 40;

export const signalHeight = 42;

/**
 * Desenha um texto como sinal digital: cada letra vira os 8 bits do seu código ASCII,
 * com o traço alto para 1 e baixo para 0.
 */
export function toSignal(text: string, bitWidth = 10): { path: string; width: number } {
  const bits = [...text]
    .map((letter) => letter.charCodeAt(0).toString(2).padStart(8, "0"))
    .join("");
  const steps = [...bits].map((bit, index) => {
    const level = bit === "1" ? HIGH : LOW;
    return `V${level}H${(index + 1) * bitWidth}`;
  });
  return { path: `M0 ${LOW}${steps.join("")}`, width: bits.length * bitWidth };
}
