// app/policy/page.tsx
export default function PolicyPage() {
  return (
    <main className="min-h-screen px-6 py-16 bg-gradient-to-b from-red-50 to-white">
      <h1 className="text-5xl font-bold text-center text-red-600">
        Privacy & Policy 🔐
      </h1>

      <div className="max-w-5xl mx-auto mt-10 bg-white p-8 rounded-3xl shadow-xl leading-8 text-gray-700">
        <p>• Your personal data is securely protected.</p>
        <p>• Customer details are never shared without consent.</p>
        <p>• Partner shops must maintain valid FSSAI compliance.</p>
        <p>• Complaints may lead to warnings or removal from platform.</p>
        <p>• Shopal aims for trust, fairness and safe ordering.</p>
      </div>
    </main>
  );
}