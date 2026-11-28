import { useState } from "react";
import "./form.scss";

export default function App() {
  const [mode, setMode] = useState("login"); // "login" ou "register"
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState(null); // { type: "success" | "error", text }
  const [loading, setLoading] = useState(false);

  const isLogin = mode === "login";

  async function handleSubmit(e) {
    e.preventDefault(); // empêche le rechargement de la page
    setMessage(null);
    setLoading(true);

    try {
      const response = await fetch(`/api/auth/${mode}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json().catch(() => null);

      if (response.ok) {
        setMessage({ type: "success", text: data.message });
        setPassword("");
      } else {
        setMessage({ type: "error", text: data?.message || "Une erreur est survenue" });
      }
    } catch {
      setMessage({ type: "error", text: "Impossible de contacter le serveur" });
    } finally {
      setLoading(false);
    }
  }

  function switchMode() {
    setMode(isLogin ? "register" : "login");
    setMessage(null);
  }

  return (
    <main className="page">
      <form className="card" onSubmit={handleSubmit}>
        <h1>{isLogin ? "Connexion" : "Inscription"}</h1>

        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="toto@mail.fr"
          autoComplete="email"
          required
        />

        <label htmlFor="password">Mot de passe</label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder={isLogin ? "Votre mot de passe" : "8 caractères minimum"}
          autoComplete={isLogin ? "current-password" : "new-password"}
          minLength={isLogin ? undefined : 8}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Chargement..." : isLogin ? "Se connecter" : "Créer mon compte"}
        </button>

        {message && <p className={`message ${message.type}`}>{message.text}</p>}

        <p className="switch">
          {isLogin ? "Pas encore de compte ?" : "Déjà un compte ?"}{" "}
          <button type="button" className="link" onClick={switchMode}>
            {isLogin ? "S'inscrire" : "Se connecter"}
          </button>
        </p>
      </form>
    </main>
  );
}