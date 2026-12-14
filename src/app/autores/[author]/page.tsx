import {permanentRedirect} from "next/navigation";
type Props={params:Promise<{author:string}>};
export default async function AuthorRedirect({params}:Props){const {author}=await params;permanentRedirect("/perfil/"+encodeURIComponent(author));}
