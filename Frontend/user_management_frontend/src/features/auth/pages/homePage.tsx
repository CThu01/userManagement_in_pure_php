import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../../hooks/useAuth";

export default function HomePage() {
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      navigate(`/users/${user.id}`, { replace: true });
    }
  }, [user, navigate]);

  return <div>Redirecting to your profile...</div>;
}
