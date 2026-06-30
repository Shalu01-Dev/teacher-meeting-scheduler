import Card from "../../components/ui/Card";

export default function DashboardPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">
        Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        <Card title="Upcoming Meetings">
          <p className="text-4xl font-bold text-blue-600">
            12
          </p>
        </Card>

        <Card title="Completed Meetings">
          <p className="text-4xl font-bold text-green-600">
            48
          </p>
        </Card>

        <Card title="Attendance">
          <p className="text-4xl font-bold text-yellow-600">
            92%
          </p>
        </Card>

        <Card title="Cancelled">
          <p className="text-4xl font-bold text-red-600">
            3
          </p>
        </Card>
      </div>
    </div>
  );
}