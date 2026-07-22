import { StorePanel } from "@/components/screen/StorePanel";
import { store } from "@/content/store";

export const metadata = {
  title: "Store | Pretty in Pain Studio",
};

export default function StorePage() {
  return (
    <StorePanel
      title={store.title}
      description={store.description}
      items={store.items}
    />
  );
}
