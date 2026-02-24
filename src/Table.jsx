import useFetch from "./useFetch";

export default function Table() {
  const {
    data: users,
    error,
    loading,
    refetch,
  } = useFetch("https://jsonplaceholder.typicode.com/users");

  return (
    <div style={{ padding: "20px" }}>
      <h1>user list</h1>
      {loading && <div className="spinner">Loading...</div>}
      {error && (
        <div>
          <p>Error: {error}</p>
          <button onClick={refetch}>retry</button>
        </div>
      )}
      {!loading && !error && users.length > 0 && (
        <table border="1" cellPadding="8">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Company</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.company.name}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
