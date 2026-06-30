"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import userService from "@/services/user.service";
import { User, UserRole } from "@/types/user";
import { getToken } from "@/utils/auth";
import Loader from "@/components/ui/Loader";
import EmptyState from "@/components/ui/EmptyState";
import Table from "@/components/ui/Table";

export default function CandidatesPage() {
  const router = useRouter();
  const [candidates, setCandidates] = useState<User[]>([]);
  const [filteredCandidates, setFilteredCandidates] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const token = getToken();
    if (!token) {
      router.replace("/login");
      return;
    }
    fetchCandidates();
  }, [router]);

  useEffect(() => {
    filterCandidates();
  }, [candidates, searchTerm]);

  const fetchCandidates = async () => {
    try {
      const response = await userService.getUsers(UserRole.CANDIDATE);
      setCandidates(response.data);
      setError("");
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to fetch candidates.");
    } finally {
      setLoading(false);
    }
  };

  const filterCandidates = () => {
    let filtered = [...candidates];

    if (searchTerm) {
      filtered = filtered.filter(
        (candidate) =>
          candidate.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          candidate.email.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredCandidates(filtered);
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
          Candidates
        </h1>
      </div>

      <div className="mb-6">
        <input
          type="text"
          placeholder="Search candidates..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full max-w-md rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:outline-none"
        />
      </div>

      {filteredCandidates.length === 0 ? (
        <EmptyState
          title="No candidates found"
          description={searchTerm ? "Try adjusting your search." : "No candidates registered yet."}
        />
      ) : (
        <Table headers={["Name", "Email", "Joined"]}>
          {filteredCandidates.map((candidate) => (
            <tr key={candidate._id} className="hover:bg-gray-50">
              <td className="px-4 py-3 font-medium text-gray-900">
                {candidate.name}
              </td>
              <td className="px-4 py-3 text-gray-600">
                {candidate.email}
              </td>
              <td className="px-4 py-3 text-gray-600">
                {candidate.createdAt ? new Date(candidate.createdAt).toLocaleDateString() : "-"}
              </td>
            </tr>
          ))}
        </Table>
      )}
    </div>
  );
}
