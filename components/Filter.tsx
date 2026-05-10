// components/Filter.tsx
import Link from "next/link";

const categories = [
  { id: "all", name: "All" },
  { id: "1", name: "Clothes" },
  { id: "2", name: "Electronics" },
  { id: "3", name: "Furniture" },
  { id: "4", name: "Shoes" },
];

export default function Filter() {
  return (
    <div className="flex gap-4 justify-center my-6">
      {categories.map((cat) => (
        <Link
          key={cat.id}
          href={`/products?category=${cat.id}`}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
        >
          {cat.name}
        </Link>
      ))}
    </div>
  );
}