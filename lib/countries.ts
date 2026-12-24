export type ParticipationTier = "Alta" | "Media" | "Emergente";

export type ParticipatingCountry = {
  id: string;
  name: string;
  flag: string;
  contributions: number;
  tier: ParticipationTier;
};

export const participatingCountries: ParticipatingCountry[] = [
  { id: "152", name: "Chile", flag: "/flags/cl.svg", contributions: 148, tier: "Alta" },
  { id: "484", name: "México", flag: "/flags/mx.svg", contributions: 132, tier: "Alta" },
  { id: "170", name: "Colombia", flag: "/flags/co.svg", contributions: 46, tier: "Media" },
  { id: "591", name: "Panamá", flag: "/flags/pa.svg", contributions: 18, tier: "Media" },
  { id: "076", name: "Brasil", flag: "/flags/br.svg", contributions: 24, tier: "Emergente" },
  { id: "218", name: "Ecuador", flag: "/flags/ec.svg", contributions: 14, tier: "Emergente" },
  { id: "188", name: "Costa Rica", flag: "/flags/cr.svg", contributions: 11, tier: "Emergente" },
];

export const tierLabels: Record<ParticipationTier, string> = {
  Alta: "Alta",
  Media: "Media",
  Emergente: "Emergente",
};
