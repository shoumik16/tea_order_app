

import { Suspense } from "react";
import { auth, signOut } from "@/auth";
import { redirect } from "next/navigation";

export default function Dashboard() {
  return (
    <Suspense fallback={<p>Loading dashboard...</p>}>
      <DashboardContent />
    </Suspense>
  );
}

async function DashboardContent() {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  return (
    <main>
      <h1>Welcome, {session.user.name}</h1>

      <p>{session.user.email}</p>

      <form
        action={async () => {
          "use server";

          await signOut({
            redirectTo: "/login",
          });
        }}
      >
        <button type="submit">
          Logout
        </button>
      </form>
    </main>
  );
}
