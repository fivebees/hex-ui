import { Suspense } from "react";
import { PortalCatalog } from "../../portal/PortalCatalog";

export const metadata = {
  title: "Portal klienta · Hex UI",
  description: "Wzorzec portalu klienta Hive. Jasny i ciemny motyw, rola admina i klienta.",
};

export default function PortalPage() {
  return (
    <Suspense fallback={<p style={{ fontFamily: "system-ui, sans-serif", padding: 24 }}>Ładowanie portalu…</p>}>
      <PortalCatalog
        brand={{ name: "fivebees", mark: "hive" }}
        admin={{
          name: "Patrycja Glapa",
          roleLabel: "fivebees · admin",
          initials: "PG",
          menuLabel: "fivebees (admin)",
        }}
        materialsFrom="materiałów od fivebees"
        keeper={{ name: "Patrycja Glapa", initials: "PG" }}
      />
    </Suspense>
  );
}
