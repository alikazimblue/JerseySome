import { Suspense } from "react";
import { AuthPortal } from "@/components/auth/auth-portal";
import Loading from "@/app/loading";

export default function LoginPage() {
  return (
    <Suspense fallback={<Loading />}>
      <AuthPortal initialMode="login" />
    </Suspense>
  );
}
