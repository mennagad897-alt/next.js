import Link from 'next/link';

// تعريف شكل بيانات اليوزر عشان نتجنب ايرور الـ any
interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  image: string;
  company: {
    title: string;
  };
}

async function getUsers(): Promise<User[]> {
  const res = await fetch('https://dummyjson.com/users?limit=12');
  if (!res.ok) throw new Error('Failed to fetch users');
  const data = await res.json();
  return data.users;
}

export default async function UsersPage() {
  const users = await getUsers();

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-extrabold mb-10 text-center text-blue-900">Users Directory</h1>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {users.map((user) => (
          <div key={user.id} className="bg-white border border-gray-100 rounded-2xl p-6 text-center shadow-sm hover:shadow-xl transition-all duration-300">
            <img 
              src={user.image} 
              alt={user.firstName} 
              className="w-24 h-24 rounded-full mx-auto mb-4 bg-slate-100 border-2 border-blue-500 shadow-sm"
            />
            
            <h2 className="text-xl font-bold text-gray-800">{user.firstName} {user.lastName}</h2>
            <p className="text-gray-500 text-sm mb-1">{user.email}</p>
            <p className="text-blue-400 text-xs font-semibold mb-4 italic">{user.company.title}</p>
            
            <Link 
              href={`/users/${user.id}`}
              className="inline-block w-full py-2 bg-blue-600 text-white rounded-xl text-sm font-medium hover:bg-blue-700 transition shadow-md"
            >
              View Full Profile
            </Link> 
          </div>
        ))}
      </div>
    </div>
  );
}