import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Imagotip } from "@/components/brand/Imagotip";
import { EntraForm } from "./EntraForm";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("entra");
  return { title: t("titol"), robots: { index: false } };
}

export default async function EntraPage({ searchParams }: { searchParams: Promise<{ torna?: string }> }) {
  const { torna } = await searchParams;
  const t = await getTranslations("entra");
  // Només es mostra si el desplegament té compte de demo (npm run demo:usuari).
  const demoCorreu = process.env.NEXT_PUBLIC_DEMO_EMAIL;
  const demoContrasenya = process.env.NEXT_PUBLIC_DEMO_PASSWORD;
  return (
    <main className="textura-granat grid min-h-dvh place-items-center px-4 py-10">
      <div className="w-full max-w-sm rounded-targeta bg-paper p-7">
        <Imagotip className="h-9" />
        <h1 className="mt-6 text-[1.8rem]">{t("titol")}</h1>
        <p className="mt-1 text-tinta">{t("subtitol")}</p>
        <EntraForm torna={torna ?? "/panel"} />
        {demoCorreu && demoContrasenya && (
          <aside className="mt-6 rounded-xl bg-groc/40 p-4 text-sm">
            <p className="font-semibold">{t("demoTitol")}</p>
            <p className="mt-1">{t("demoText")}</p>
            <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-3 gap-y-0.5">
              <dt className="font-semibold">{t("demoCorreu")}</dt>
              <dd className="select-all font-mono">{demoCorreu}</dd>
              <dt className="font-semibold">{t("demoContrasenya")}</dt>
              <dd className="select-all font-mono">{demoContrasenya}</dd>
            </dl>
          </aside>
        )}
      </div>
    </main>
  );
}
