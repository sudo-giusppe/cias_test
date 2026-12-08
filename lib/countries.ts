export type CountryContribution = {
  id: string;
  name: string;
  coordinates: [number, number];
  contributions: number;
  universities: string[];
  topics: string[];
};

export const countryContributions: CountryContribution[] = [
  {
    id: "152",
    name: "Chile",
    coordinates: [-70.67, -33.45],
    contributions: 148,
    universities: ["UST", "UNAB"],
    topics: ["Economía circular", "Ingeniería ambiental", "Una Salud"],
  },
  {
    id: "484",
    name: "México",
    coordinates: [-99.13, 19.43],
    contributions: 132,
    universities: ["UACJ", "UABC"],
    topics: ["Restauración", "Energías renovables", "Responsabilidad social"],
  },
  {
    id: "170",
    name: "Colombia",
    coordinates: [-74.07, 4.71],
    contributions: 46,
    universities: ["UTADEO"],
    topics: ["Economía circular", "Territorio"],
  },
  {
    id: "604",
    name: "Perú",
    coordinates: [-77.04, -12.05],
    contributions: 38,
    universities: ["ULIMA"],
    topics: ["Ingeniería ambiental", "Una Salud"],
  },
  {
    id: "032",
    name: "Argentina",
    coordinates: [-58.38, -34.6],
    contributions: 27,
    universities: ["Red CIAS"],
    topics: ["Energías renovables", "Innovación"],
  },
  {
    id: "076",
    name: "Brasil",
    coordinates: [-47.88, -15.79],
    contributions: 24,
    universities: ["Red CIAS"],
    topics: ["Restauración", "Cambio climático"],
  },
  {
    id: "591",
    name: "Panamá",
    coordinates: [-79.52, 8.98],
    contributions: 18,
    universities: ["USMA"],
    topics: ["Cooperación académica", "Responsabilidad social"],
  },
  {
    id: "218",
    name: "Ecuador",
    coordinates: [-78.47, -0.18],
    contributions: 14,
    universities: ["Red CIAS"],
    topics: ["Una Salud", "Energías renovables"],
  },
  {
    id: "188",
    name: "Costa Rica",
    coordinates: [-84.09, 9.93],
    contributions: 11,
    universities: ["Red CIAS"],
    topics: ["Restauración", "Economía circular"],
  },
  {
    id: "858",
    name: "Uruguay",
    coordinates: [-56.16, -34.9],
    contributions: 9,
    universities: ["Red CIAS"],
    topics: ["Energías renovables"],
  },
  {
    id: "068",
    name: "Bolivia",
    coordinates: [-68.12, -16.49],
    contributions: 7,
    universities: ["Red CIAS"],
    topics: ["Restauración", "Desarrollo regional"],
  },
  {
    id: "600",
    name: "Paraguay",
    coordinates: [-57.58, -25.26],
    contributions: 6,
    universities: ["Red CIAS"],
    topics: ["Economía circular"],
  },
  {
    id: "320",
    name: "Guatemala",
    coordinates: [-90.51, 14.63],
    contributions: 5,
    universities: ["Red CIAS"],
    topics: ["Una Salud", "Responsabilidad social"],
  },
  {
    id: "214",
    name: "Rep. Dominicana",
    coordinates: [-69.93, 18.49],
    contributions: 4,
    universities: ["Red CIAS"],
    topics: ["Cooperación académica"],
  },
];

export const totalContributions = countryContributions.reduce(
  (sum, country) => sum + country.contributions,
  0,
);

export const topCountries = [...countryContributions]
  .sort((a, b) => b.contributions - a.contributions)
  .slice(0, 6);
