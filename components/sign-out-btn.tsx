"use client";
import { useRouter } from "next/navigation";
import { signOut } from "../lib/auth/auth-client";
import { DropdownMenuItem } from "@/components/ui/dropdown-menu";
export default function SignOutBtn() {
  const router = useRouter();
  return (
    <DropdownMenuItem
      onClick={async () => {
        const result = await signOut();
        if (result.data?.success) {
          router.push("/sign-in");
        } else {
          alert("Failed to log out. Please try again.");
        }
      }}
    >
      Log out
    </DropdownMenuItem>
  );
}
