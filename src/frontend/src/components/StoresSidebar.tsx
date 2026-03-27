import { STORES } from "../data/sampleProducts";

export function StoresSidebar() {
  return (
    <aside
      className="bg-white rounded-2xl shadow-card p-5"
      id="stores"
      data-ocid="stores.section"
    >
      <h3 className="text-lg font-bold text-foreground mb-4">
        Shop by <span className="text-pink">Stores</span>
      </h3>
      <div className="grid grid-cols-2 gap-3">
        {STORES.map((store) => (
          <a
            key={store.name}
            href={`#store-${store.name.toLowerCase()}`}
            className="flex flex-col items-center gap-1.5 p-3 rounded-xl border border-border hover:border-pink hover:shadow-md transition-all group"
            style={{ backgroundColor: store.bg }}
            data-ocid="stores.link"
          >
            <div
              className="text-sm font-black tracking-tight"
              style={{ color: store.color }}
            >
              {store.name}
            </div>
            <span className="text-[10px] text-muted-foreground">
              View Deals
            </span>
          </a>
        ))}
      </div>
    </aside>
  );
}
