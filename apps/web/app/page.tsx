"use client"
// import { api } from "~/trpc/server";
// import { trpc } from "~/trpc/client";
// import { useRouter } from "next/navigation"
// import { useEffect } from "react";
import { useUser } from "~/hooks/api/auth";

export default function Home() {
  // const { status } = await api.health.getHealth.query();

  // const { message } = await api.chaicode.query({ email: "user@chaicode.com" });
  // const { data } = trpc.chaicode.useQuery({ email: "user@chaicode.com" });

  const { user } = useUser();
  // const router = useRouter();

  // useEffect(() => {
  //   if (user && user.id) {
  //     router.replace("/dashboard")
  //   } else {
  //     router.replace("/authpage")
  //   }
  // }, [user, router])

  return (
    <main className="min-h-screen min-w-screen flex justify-center items-center bg-gray-500">
      <div>
        {/* <h1 className="text-3xl">Message from Client Page chaicode api</h1> */}
        <h1 className="text-3xl">User Info from JSON: {JSON.stringify(user, null, 2)}</h1>
        <h1 className="text-3xl">User Info:</h1>
        <h2>{user?.firstName}</h2>
        <h2>{user?.lastName}</h2>
        <h2>{user?.email}</h2>
        <h2>{user?.profileImageUrl}</h2>
        {/* <h2>Server Message: {data?.message}</h2> */}
      </div>
    </main>
  );
}
