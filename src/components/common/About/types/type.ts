export type AboutStat = {
  value: string;
  label: string;
};

export type AboutValue = {
  title: string;
  description: string;
  icon: "badge" | "package" | "headphones";
  imageSrc: string;
  imageAlt: string;
};

export type AboutStep = {
  title: string;
  description: string;
  icon: "scan" | "shield" | "sparkles" | "truck";
  imageSrc: string;
  imageAlt: string;
};

export type AboutCategory = {
  title: string;
  description: string;
  icon: "laptop" | "audio" | "smart-home" | "gaming";
  imageSrc: string;
  imageAlt: string;
};
