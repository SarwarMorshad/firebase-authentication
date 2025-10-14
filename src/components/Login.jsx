import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import React from "react";
import auth from "../firebase/firebase.init";

const googleProvider = new GoogleAuthProvider();

const Login = () => {
  const handleGoogleSignIn = () => {
    signInWithPopup(auth, googleProvider)
      .then((result) => {
        console.log(result);
      })
      .catch((error) => {
        console.log("error: ", error);
      });
  };
  return (
    <div>
      <h2>Please Log In</h2>
      <button onClick={handleGoogleSignIn}>Sign In With Google</button>
    </div>
  );
};

export default Login;
