import { redirect } from "next/navigation";

// Nothing exists behind sign-in before M1, so the root sends everyone there.
export default function RootPage(): never {
  redirect("/sign-in");
}
