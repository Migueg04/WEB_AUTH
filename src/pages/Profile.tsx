import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { signOut } from "firebase/auth";
import { authService } from "../firebase/firebaseConf";

export const Profile = () => {
  const context = useContext(AuthContext);

  return (
    <>
      <h1>Profile</h1>
      <p>Email: {context?.user?.email}</p>
      <p>UID: {context?.user?.uid}</p>
      <button onClick={() => signOut(authService)}>Sign out</button>
    </>
  );
};