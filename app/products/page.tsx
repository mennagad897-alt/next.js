import Image from "next/image";
import Filter from "../../components/Filter";
import { Product } from "../type/product";

// 1. دالة جلب البيانات - جعلناها مرنة (Robust) عشان الصفحة ماتقعش
async function fetchProducts(categoryId?: string): Promise<Product[]> {
  try {
    // بناء الرابط: لو الـ category مش رقم، هنجيب كل المنتجات عشان نتفادى الـ Error
    const isNumber = categoryId && !isNaN(Number(categoryId));
    const apiUrl = isNumber && categoryId !== "all"
      ? `https://api.escuelajs.co/api/v1/products/?categoryId=${categoryId}`
      : `https://api.escuelajs.co/api/v1/products`;

    const res = await fetch(apiUrl, { cache: "no-store" });

    if (!res.ok) return []; // لو السيرفر رد بغلط، رجع مصفوفة فاضية بدل ما توقع الصفحة
    
    return res.json();
  } catch (error) {
    return []; // في حالة حدوث أي مشكلة في الاتصال
  }
}

interface Props {
  searchParams: Promise<{ category?: string }>;
}

export default async function ProductsPage({ searchParams }: Props) {
  // 2. فك الـ searchParams
  const { category } = await searchParams;

  // 3. جلب البيانات (الصفحة هتفتح في كل الأحوال دلوقتي)
  const products = await fetchProducts(category);

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6 text-center">Our Products</h1>

      <Filter />

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-8">
        {products.length > 0 ? (
          products.map((product: Product) => (
            <div
              key={product.id}
              className="border p-4 rounded-lg shadow hover:shadow-lg transition-shadow bg-white"
            >
              <div className="relative h-48 w-full mb-4">
                {/* تأكدي من استخدام index 0 لأنها مصفوفة صور */}
                <Image
                  src={product.images[0] || "/fallback-image.png"} 
                  alt={product.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-contain"
                />
              </div>
              <h2 className="font-semibold line-clamp-2 h-12">
                {product.title}
              </h2>
              <p className="text-blue-600 font-bold mt-2">${product.price}</p>
            </div>
          ))
        ) : (
          <div className="text-center col-span-full py-20">
            <p className="text-gray-500 text-xl">No products found or API issue.</p>
            <p className="text-sm text-gray-400">Try choosing a numeric category ID.</p>
          </div>
        )}
      </div>
    </div>
  );
}