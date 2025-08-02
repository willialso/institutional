import React from "react";
export default function LoginPage() {
  return (
    <form>
      <h2>Login</h2>
      <input type="text" placeholder="Institution ID" />
      <input type="password" placeholder="Password" />
      <button type="submit">Login</button>
    </form>
  );
}
