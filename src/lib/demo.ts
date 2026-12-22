import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";

// Compte de demo del portfolio: un usuari fictici que és "amo" (veu i toca tot el panell) però no pot fer res que
// surti de l'aplicació. Les dades són simulades; això protegeix els clients reals, la quota de la IA i el magatzem de fotos.

/** Crides a la IA que pot fer el compte de demo per hora, entre totes. Es pot canviar amb DEMO_IA_QUOTA_HORA. */
export const QUOTA_IA_DEMO = Number(process.env.DEMO_IA_QUOTA_HORA) || 8;

/** true si la sessió és la del compte de demo. Si la comprovació falla, es tracta com a demo (més segur). */
export async function esDemo(supabase: SupabaseClient): Promise<boolean> {
  const { data, error } = await supabase.rpc("is_demo");
  return error ? true : data === true;
}

export const ERROR_DEMO = "No disponible al compte de demo";
