import { Navigate } from "react-router-dom";

const ProtectedRoute=({
children,
role,
user
})=>{

if(!user){

return <Navigate to="/login" />;
}

if(role && user.role!==role){

return <Navigate to="/" />;
}

return children;
};

export default ProtectedRoute;