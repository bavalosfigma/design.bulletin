/** Placeholder contributors — shuffle at display time. */
export const ALUMNI_CONTRIBUTOR_NAMES = [
  "Aanya Sharma",
  "Ben Okonkwo",
  "Camille Dubois",
  "Diego Alvarez",
  "Elena Vasquez",
  "Finn MacLeod",
  "Grace Lindholm",
  "Hiro Tanaka",
  "Imani Jefferson",
  "Jonas Kline",
  "Keiko Mori",
  "Luis Herrera",
  "Maeve O'Connell",
  "Noah Eisenberg",
  "Priya Nair",
  "Quinn Brennan",
  "Rosa Mendez",
  "Samira Haddad",
  "Tyler Cho",
  "Uma Krishnan",
  "Violet Marsh",
  "Wes Park",
  "Ximena Ruiz",
  "Yuki Sato",
  "Zara Whitfield",
  "Amir Soliman",
  "Bella Cromwell",
  "CJ Fontaine",
  "Dani Orlov",
  "Eden Brooks",
  "Farah Ahmadi",
  "Gus Navarro",
  "Hana Petrovic",
  "Isla Cameron",
  "Jae Kim",
  "Kira Novak",
  "Leo Hartmann",
  "Mina El-Sayed",
  "Nico Valente",
  "Olive Nguyen",
  "Paz Romero",
  "Reese Holloway",
  "Sora Ito",
  "Tess Gallagher",
  "Ulysses Roy",
  "Vera Sjöberg",
  "Wynn Carver",
  "Yara Boutros",
  "Zoe Kaplan",
  "Alex Mercer",
] as const;

export function shuffleNames(
  names: readonly string[],
  random: () => number = Math.random,
): string[] {
  const copy = [...names];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [copy[i], copy[j]] = [copy[j]!, copy[i]!];
  }
  return copy;
}

export function chunkNames(names: string[], chunks: number): string[][] {
  const size = Math.ceil(names.length / chunks);
  const result: string[][] = [];
  for (let i = 0; i < chunks; i += 1) {
    result.push(names.slice(i * size, (i + 1) * size));
  }
  return result;
}