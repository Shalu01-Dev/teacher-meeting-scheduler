interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function EditMeetingPage({
  params,
}: PageProps) {
  const { id } = await params;

  return (
    <div className="rounded-xl bg-white p-8 shadow">
      <h1 className="mb-4 text-3xl font-bold">
        Edit Meeting
      </h1>

      <p>Meeting ID: {id}</p>
    </div>
  );
}