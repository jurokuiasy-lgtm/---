import { redirect } from "next/navigation";
import { DEFAULT_COUNTRY } from "@/lib/regions";

// Real geo-IP detection goes to middleware later; for now everyone lands on Kyrgyzstan.
export default function RootPage() {
  redirect(`/${DEFAULT_COUNTRY.code}/${DEFAULT_COUNTRY.languages[0]}`);
}
