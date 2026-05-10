import Link from 'next/link';
import { auth, signOut } from "@/app/_lib/auth"; // استيراد الوظائف اللي جهزناها
import Image from "next/image";

export default async function Navbar() {
  // بنجيب بيانات الجلسة عشان نعرف فيه حد مسجل ولا لأ
  const session = await auth();

  return (
    <nav className="bg-slate-800 text-white p-4 mb-6">
      <div className="container mx-auto flex justify-between items-center">
        {/* الروابط الأساسية */}
        <div className="flex gap-6 items-center">
          <Link href="/" className="hover:text-blue-400 font-bold">Home</Link>
          <Link href="/about" className="hover:text-blue-400">About</Link>
          <Link href="/contact" className="hover:text-blue-400">Contact</Link>
          <Link href="/products" className="hover:text-blue-400">Products</Link>
          <Link href="/users" className="hover:text-blue-400">Users</Link>
        </div>

        {/* الجزء الخاص بالمستخدم (الجديد) */}
        <div className="flex gap-4 items-center">
          {session?.user ? (
            <>
              {/* زرار تسجيل الخروج */}
              <form
                action={async () => {
                  "use server";
                  await signOut({ redirectTo: "/login" });
                }}
              >
                <button className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded">
                  Logout
                </button>
              </form>
              {/* صورة المستخدم */}
              <Image
                src={session.user.image as string}
                width={35}
                height={35}
                alt="User Profile"
                className="rounded-full border-2 border-blue-400"
              />
            </>
          ) : (
            /* لو مش مسجل يظهر زرار Login */
            <Link href="/login" className="bg-blue-500 hover:bg-blue-600 px-4 py-1 rounded">
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}