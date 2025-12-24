import "./App.css";
import { Button } from "./components/Button";

export default function App() {
  return (
    <div>
      <Button type="primary" action={() => alert("Login")} Text="Login" />
      <Button
        type="secondary"
        action={() => alert("register")}
        Text="register"
      />
      <Button
        type="secondaryt"
        action={() => alert("contact Us")}
        Text="contact Us"
      />
    </div>
  );
}
