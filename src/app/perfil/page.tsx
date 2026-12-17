import {Suspense} from "react";
import {AccountHub} from "@/components/profile/account-hub";
export const metadata={title:"Meu perfil e configurações — Roforge"};
export default function AccountPage(){return <main className="site-shell"><Suspense fallback={<p>Carregando perfil…</p>}><AccountHub/></Suspense></main>;}
