export type ParticipationTier = "Alta" | "Media" | "Emergente";

export type ParticipatingCountry = {
  id: string;
  name: string;
  flag: string;
  contributions: number;
  tier: ParticipationTier;
};

export const participatingCountries: ParticipatingCountry[] = [
  { id: "152", name: "Chile", flag: "🇨🇱", contributions: 148, tier: "Alta" },
  { id: "484", name: "México", flag: "🇲🇽", contributions: 132, tier: "Alta" },
  { id: "170", name: "Colombia", flag: "🇨🇴", contributions: 46, tier: "Media" },
  { id: "591", name: "Panamá", flag: "🇵🇦", contributions: 18, tier: "Media" },
  { id: "076", name: "Brasil", flag: "🇧🇷", contributions: 24, tier: "Emergente" },
  { id: "218", name: "Ecuador", flag: "🇪🇨", contributions: 14, tier: "Emergente" },
  { id: "188", name: "Costa Rica", flag: "🇨🇷", contributions: 11, tier: "Emergente" },
];

export const tierLabels: Record<ParticipationTier, string> = {
  Alta: "Alta",
  Media: "Media",
  Emergente: "Emergente",
};
