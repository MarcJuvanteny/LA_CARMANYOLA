/**
 * npm run demo:usuari
 *
 * Crea (o actualitza) el compte de demo del portfolio al projecte de .env.local: un usuari fictici que és "amo"
 * però marcat a `demo_users`, de manera que no pot enviar avisos reals, pujar fotos ni gastar la quota completa de la IA.
 * Correu i contrasenya surten de DEMO_EMAIL i DEMO_PASSWORD (la contrasenya és pública a propòsit: és el que es posa a la pàgina d'entrada).
 * Cal haver aplicat la migració 20261222090000_compte_demo.
 */

import { createClient } from "@supabase/supabase-js";
import postgres from "postgres";

const email = process.env.DEMO_EMAIL?.trim().toLowerCase();
const contrasenya = process.env.DEMO_PASSWORD;
if (!email || !email.includes("@") || !contrasenya || contrasenya.length < 10) {
  console.error("Falten DEMO_EMAIL i DEMO_PASSWORD (mínim 10 caràcters). Exemple: DEMO_EMAIL=demo@lacarmanyola.example");
  process.exit(1);
}

async function main() {
  const admin = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const { data: llista, error: e1 } = await admin.auth.admin.listUsers();
  if (e1) throw e1;
  let user = llista.users.find((u) => u.email === email);
  if (user) {
    const { error } = await admin.auth.admin.updateUserById(user.id, { password: contrasenya, email_confirm: true });
    if (error) throw error;
  } else {
    const { data, error } = await admin.auth.admin.createUser({ email, password: contrasenya, email_confirm: true });
    if (error) throw error;
    user = data.user!;
  }

  const sql = postgres(process.env.DATABASE_URL!, { onnotice: () => {} });
  await sql`insert into public.owners (user_id) values (${user.id}) on conflict do nothing`;
  await sql`insert into public.demo_users (user_id) values (${user.id}) on conflict do nothing`;
  await sql.end();
  console.log(`✓ ${email} és el compte de demo (amo amb límits).`);
}

main().catch((e) => {
  console.error("Error:", e instanceof Error ? e.message : e);
  process.exit(1);
});
