export default function LoginPage() {
  return (
    <div className="flex h-screen items-center justify-center bg-gray-100">
      <div className="w-full max-w-md rounded-lg bg-white p-8 shadow">
        <h1 className="mb-6 text-center text-2xl font-bold">
          Teacher Meeting Scheduler
        </h1>

        <button className="w-full rounded-lg bg-blue-600 py-3 text-white hover:bg-blue-700">
          Continue with Google
        </button>
      </div>
    </div>
  );
}