"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import userService from "@/services/user.service";
import { User, UserRole } from "@/types/user";
import { getToken } from "@/utils/auth";
import Loader from "@/components/ui/Loader";
import EmptyState from "@/components/ui/EmptyState";
import Table from "@/components/ui/Table";

export default function TeachersPage() {
  const router = useRouter();
  const [teachers, setTeachers] = useState<User[]>([]);
  const [filteredTeachers, setFilteredTeachers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const token = getToken();
    if (!token) {
      router.replace("/login");
      return;
    }
    fetchTeachers();
  }, [router]);

  useEffect(() => {
    filterTeachers();
  }, [teachers, searchTerm]);

  const fetchTeachers = async () => {
    try {
      const response = await userService.getUsers(UserRole.TEACHER);
      setTeachers(response.data);
      setError("");
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to fetch teachers.");
    } finally {
      setLoading(false);
    }
  };

  const filterTeachers = () => {
    let filtered = [...teachers];

    if (searchTerm) {
      filtered = filtered.filter(
        (teacher) =>
          teacher.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          teacher.email.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredTeachers(filtered);
  };

  if (loading) return <Loader />;

  if (error) {
    return (
      <div className="p-8">
        <div className="rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-red-600">
          {error}
        </div>
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-3xl font-bold">
          Teachers
        </h1>
      </div>

      <div className="mb-6">
        <input
          type="text"
          placeholder="Search teachers..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full max-w-md rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:outline-none"
        />
      </div>

      {filteredTeachers.length === 0 ? (
        <EmptyState
          title="No teachers found"
          description={searchTerm ? "Try adjusting your search." : "No teachers registered yet."}
        />
      ) : (
        <Table headers={["Name", "Email", "Joined"]}>
          {filteredTeachers.map((teacher) => (
            <tr key={teacher._id} className="hover:bg-gray-50">
              <td className="px-4 py-3 font-medium text-gray-900">
                {teacher.name}
              </td>
              <td className="px-4 py-3 text-gray-600">
                {teacher.email}
              </td>
              <td className="px-4 py-3 text-gray-600">
                {teacher.createdAt ? new Date(teacher.createdAt).toLocaleDateString() : "-"}
              </td>
            </tr>
          ))}
        </Table>
      )}
    </div>
  );
}
