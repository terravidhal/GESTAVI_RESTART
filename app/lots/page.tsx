"use client";


"use client";

import React, { useEffect, useState } from "react";
import Navbar from "@/components/layouts/navbar";
import Sidebar from "@/components/layouts/sidebar";
import { Lots } from "@/components/layouts/lots";
import { useAuthStore } from "@/stores";

import { GetShops } from "@/dal/shop/get.shop";
import { CreateShop } from "@/dal/shop/create.shop";


interface Lot {
  id: number;
  code: string;
  batiment_nom: string;
  quantite_initiale: number;
  quantite_actuelle: number;
  prix_total: number;
}




export default function DashboardPage() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [lots, setLots] = useState<Lot[]>([]);

  const { company } = useAuthStore();

  if (!company) return <div>Loading...</div>;

  // 🟢 Charger les lots depuis l’API
  useEffect(() => {
    const fetchLots = async () => {
      try {
        const response = await GetShops(company);

        // ⚠️ Si l'API retourne "data"
        const shops = response.data ?? response;

        const mappedLots: Lot[] = shops.map((s: any) => ({
          id: s.id,
          code: s.name,
          batiment_nom: s.building_name ?? "Bâtiment A",
          quantite_initiale: s.quantity_initial ?? 0,
          quantite_actuelle: s.quantity_initial ?? 0,
          prix_total: s.price_total ?? 0,
        }));

        setLots(mappedLots);
      } catch (err) {
        console.error("Erreur GetShops :", err);
      }
    };

    fetchLots();
  }, [company]);

  // 🟢 Ajouter un lot (avec appel API CreateShop)
  const addLot = async (newLot: Lot) => {
    try {
      const payload = {
        company_id: company.id,
        name: newLot.batiment_nom,
        currencyCode: newLot.prix_total,
        description: newLot.quantite_initiale,
        metadata: {genukaId : "id"},
      };

        console.log("payload 1", payload);
      const created = await CreateShop(payload, company);

      const formatted: Lot = {
        id: created.id,
        code: created.name,
        batiment_nom: created.building_name ?? "Bâtiment A",
        quantite_initiale: created.quantity_initial,
        quantite_actuelle: created.quantity_initial,
        prix_total: created.price_total,
      };

      setLots((prev) => [...prev, formatted]);
    } catch (err: any) {
      console.log("Erreur API création lot :", err.response);
    }
  };

  // 🟢 Supprimer un lot dans le state
  const deleteLot = (id: number) => {
    setLots((prev) => prev.filter((lot) => lot.id !== id));
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar onMenuClick={() => setIsSidebarOpen(true)} />

        <div className="p-6">
          <Lots
            lots={lots}
            addLot={addLot}
            deleteLot={deleteLot}
            currentUserRole="ADMIN"
          />
        </div>
      </div>
    </div>
  );
}
