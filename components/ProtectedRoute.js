import useAuth from "../hooks/useAuth";

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) return <div>Loading...</div>; // wait until auth is loaded
  if (!user) {
    window.location.href = "/login"; // or use Next.js router
    return null;
  }

  return children;
};

export default ProtectedRoute;