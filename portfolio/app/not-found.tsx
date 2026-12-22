import Link from "next/link";
import { Page, primary } from "@/components/ui";
export default function NotFound() { return <Page title="Page not found" intro="That page does not exist."><Link href="/" className={primary}>Go home</Link></Page>; }
