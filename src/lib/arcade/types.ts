export type ArcadeButtonConfig = {
  id: string;
  label: string;
  href: string;
  asset: string;
  color: string;
  shade: string;
};

export type ScreenSection = {
  heading: string;
  body: string;
};

export type ScreenContent = {
  title: string;
  sections: ScreenSection[];
};

export type StoreItem = {
  name: string;
  price: string;
  description: string;
};

export type ScheduleEntry = {
  date: string;
  event: string;
  location: string;
};
