import { Navigate } from "react-router-dom";

// Redirect Index to Landing page
const Index = () => {
  return <Navigate to="/" replace />;
};

export default Index;
