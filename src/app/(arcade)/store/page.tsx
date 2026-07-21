import { store } from "@/src/content/store";
import { StorePanel } from "@/src/components/screen/StoreSchedulePanels";

export default function StorePage() {
  return (
    <StorePanel
      title={store.title}
      description={store.description}
      items={store.items}
    />
  );
}
