import { Metadata } from 'next';
import Link from 'next/link';
// دالة لجلب البيانات (عشان نستخدمها في الميتاداتا وفي الصفحة)
async function getUser(id: string) {
  const res = await fetch(`https://dummyjson.com/users/${id}`);
  return res.json();
}

// --- Dynamic Metadata ---
export async function generateMetadata({ params }: { params: Promise<{ userId: string }> }): Promise<Metadata> {
  const { userId } = await params;
  const user = await getUser(userId);
  
  return {
    title: `Profile of ${user.firstName}`,
    description: `Details about ${user.firstName} ${user.lastName}`,
  };
}

// الكومبوننت الأساسي للصفحة
export default async function UserDetails({ params }: { params: Promise<{ userId: string }> }) {
  const { userId } = await params;
  const user = await getUser(userId);

  return (
    <div className="p-10">
       <h1>{user.firstName}s Profile</h1>
    <div className="flex flex-col items-center justify-center min-h-[90vh] bg-slate-50 p-6">
      <div className="bg-white p-10 rounded-3xl shadow-2xl text-center border max-w-md w-full relative overflow-hidden">
        {/* خط ديكور علوي */}
        <div className="absolute top-0 left-0 w-full h-2 bg-blue-600"></div>
        
        <img 
          src={user.image} 
          className="w-32 h-32 rounded-full mx-auto mb-6 shadow-lg border-4 border-white ring-4 ring-blue-50"
          alt={user.firstName}
        />
        
        <h1 className="text-3xl font-black text-gray-900">{user.firstName} {user.lastName}</h1>
        <p className="text-blue-600 font-bold mb-4 uppercase tracking-widest text-sm">User ID: {user.id}</p>
        
        <div className="mt-6 text-left space-y-4 text-gray-700 border-t pt-6">
          <div className="flex justify-between font-medium"><span>Age:</span> <span className="text-gray-900">{user.age}</span></div>
          <div className="flex justify-between font-medium"><span>Email:</span> <span className="text-gray-900">{user.email}</span></div>
          <div className="flex justify-between font-medium"><span>Phone:</span> <span className="text-gray-900">{user.phone}</span></div>
          <div className="flex justify-between font-medium"><span>Gender:</span> <span className="text-gray-900 capitalize">{user.gender}</span></div>
        </div>

        <Link href="/users" className="inline-block mt-8 text-blue-500 font-semibold hover:text-blue-700 transition-colors">
           ← Back to Users List
        </Link>
      </div>
    </div>
    </div>
  );
}