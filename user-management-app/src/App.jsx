import { useMemo, useState } from "react";
import useUsers from "./hooks/useUsers";
import SearchBar from "./components/SearchBar";
import SortButton from "./components/SortButton";
import UserList from "./components/UserList";
import UserModal from "./components/UserModal";
import SkeletonLoader from "./components/SkeletonLoader";
import ErrorState from "./components/ErrorState";

function App() {
  const { users, loading, error, retry } = useUsers();

  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");
  const [selectedUser, setSelectedUser] = useState(null);

  const filteredAndSortedUsers = useMemo(() => {
  const filtered = users.filter((user) =>
    user.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

  return filtered.sort((a, b) =>
    sortOrder === "asc"
      ? a.name.localeCompare(b.name)
      : b.name.localeCompare(a.name)
  );
}, [users, searchTerm, sortOrder]);

  if (loading) return <SkeletonLoader />;

  if (error) return <ErrorState message={error} onRetry={retry} />;

  return (
  <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
    <div className="max-w-6xl mx-auto p-5">
      <h1 className="text-3xl font-bold mb-6">
        👥 User Management
      </h1>

      <div className="flex flex-col md:flex-row gap-4 mb-5">
  <SearchBar
    value={searchTerm}
    onChange={setSearchTerm}
  />

  <SortButton
    sortOrder={sortOrder}
    onToggle={() =>
      setSortOrder((prev) =>
        prev === "asc" ? "desc" : "asc"
      )
    }
  />
</div>

{filteredAndSortedUsers.length === 0 ? (
  <div className="text-center text-gray-500 text-xl mt-10">
    😔 No users found.
  </div>
) : (
  <UserList
    users={filteredAndSortedUsers}
    onUserClick={setSelectedUser}
  />
)}

<UserModal
  user={selectedUser}
  onClose={() => setSelectedUser(null)}
/>
    </div>
  </div>
);
}

export default App;
