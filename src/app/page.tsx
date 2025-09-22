// src/app/page.tsx
export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-6">
      <h2 className="text-4xl font-bold text-blue-600 mb-4">Welcome to My Home Page</h2>
      <p className="text-lg text-gray-700 mb-6">
        Ye ek simple Next.js 15 Home Page hai, bina extra packages ke.
      </p>
      <img
        src="https://via.placeholder.com/400x250"
        alt="Sample"
        className="rounded-lg shadow-md"
      />
    </main>
  );
}
