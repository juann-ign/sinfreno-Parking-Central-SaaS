import { useEffect, useRef, useState } from "react";
import { ArrowRight, LockKeyhole } from "lucide-react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios.js";
import { prepareDemoAccess } from "../api/demo-access.js";
import { retryAfterSeconds } from "../api/demo-wakeup.js";
import { renderDemo } from "../config/connections.js";
import { useAuth } from "../src/context/useAuth.js";
import { errorMessage } from "../ui/format.js";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [branding, setBranding] = useState(null);
  const [phase, setPhase] = useState("");
  const [retryUntil, setRetryUntil] = useState(0);
  const [discoveryNote, setDiscoveryNote] = useState("");
  const [error, setError] = useState("");
  const request = useRef(null);
  const discovery = useRef({ email: "", controller: null, retryAt: 0 });
  useEffect(() => {
    const pendingDiscovery = discovery.current;
    return () => {
      request.current?.abort();
      pendingDiscovery.controller?.abort();
    };
  }, []);
  useEffect(() => {
    if (!retryUntil) return;
    const timer = setTimeout(() => {
      setRetryUntil(0);
      setError("");
    }, Math.max(0, retryUntil - Date.now()));
    return () => clearTimeout(timer);
  }, [retryUntil]);
  const submit = async (event) => {
    event.preventDefault();
    if (request.current || retryUntil > Date.now()) return;
    const controller = new AbortController();
    request.current = controller;
    discovery.current.controller?.abort();
    setDiscoveryNote("");
    setPhase(renderDemo ? "wake" : "login");
    setError("");
    try {
      const body = new URLSearchParams({ username: email.trim(), password });
      await prepareDemoAccess(controller.signal);
      setPhase("login");
      const { data } = await api.post("/auth/login", body, {
        signal: controller.signal,
        timeout: 12000,
        sessionToken: null,
      });
      if (controller.signal.aborted) return;
      if (!data?.access_token || !data.user_info?.rol) throw new Error("Unexpected login response");
      localStorage.setItem("token", data.access_token);
      login(data.user_info);
      navigate(
        data.user_info.rol === "SUPERADMIN" ? "/superadmin" : "/dashboard",
        { replace: true },
      );
    } catch (failure) {
      if (controller.signal.aborted) return;
      const seconds = retryAfterSeconds(failure);
      if (seconds) {
        setRetryUntil(Date.now() + seconds * 1000);
        setError(`Demasiados intentos. Podés volver a ingresar en ${seconds} segundos.`);
      } else if (failure.response?.status === 401) {
        setError(errorMessage(failure, "Email o contraseña incorrectos."));
      } else {
        setError("El servicio de acceso no está disponible. Conservamos los datos del formulario para que puedas reintentar.");
      }
    } finally {
      request.current = null;
      if (!controller.signal.aborted) setPhase("");
    }
  };
  const discover = async (event) => {
    const address = email.trim();
    const pending = discovery.current;
    if (!address || !event.target.validity.valid || request.current ||
        pending.email === address || pending.retryAt > Date.now()) return;
    const controller = new AbortController();
    pending.email = address;
    pending.controller = controller;
    try {
      await prepareDemoAccess(controller.signal);
      const { data } = await api.post("/auth/discovery", null, {
        params: { email: address }, timeout: 5000, signal: controller.signal, sessionToken: null,
      });
      if (!controller.signal.aborted) setBranding(data);
    } catch (failure) {
      if (controller.signal.aborted) return;
      pending.email = "";
      const seconds = retryAfterSeconds(failure);
      if (seconds) {
        pending.retryAt = Date.now() + seconds * 1000;
        setDiscoveryNote(`La consulta de sucursal estará disponible en ${seconds} segundos. Podés ingresar con tu cuenta.`);
      }
    }
  };
  return (
    <main className="sf-login">
      <div className="sf-login-intro">
        <a className="sf-brand" href="/">
          Sinfreno<span>.</span>
        </a>
        <h1>
          Tu cochera,
          <br />
          en movimiento.
        </h1>
        <p>Ingresos claros, cobros verificables y turnos de caja ordenados.</p>
        <div className="sf-login-rule">
          <span />
          Operación simple. Cada movimiento, en su lugar.
        </div>
      </div>
      <section className="sf-login-card">
        <div className="sf-login-lock">
          <LockKeyhole size={24} />
        </div>
        <span className="sf-eyebrow">Acceso a tu sucursal</span>
        <h2>Bienvenido de nuevo</h2>
        <p className="sf-help">
          {branding?.empresa && branding.empresa !== "Sinfreno"
            ? branding.empresa
            : "Ingresá con tu cuenta autorizada."}
        </p>
        <form onSubmit={submit}>
          <label className="sf-field" htmlFor="login-email">
            Email
            <input
              id="login-email"
              type="email"
              autoComplete="username"
              required
              autoFocus
              value={email}
              readOnly={Boolean(phase)}
              onBlur={discover}
              onChange={(event) => {
                discovery.current.controller?.abort();
                discovery.current.email = "";
                setEmail(event.target.value);
                setBranding(null);
                setDiscoveryNote("");
              }}
            />
          </label>
          <label className="sf-field" htmlFor="login-password">
            Contraseña
            <input
              id="login-password"
              type="password"
              autoComplete="current-password"
              required
              value={password}
              readOnly={Boolean(phase)}
              onChange={(event) => setPassword(event.target.value)}
            />
          </label>
          <p role="status" className="sf-help" aria-atomic="true">
            {phase === "wake" ? "Activando la demo. El primer ingreso después de una pausa puede demorar un minuto." :
              phase === "login" ? "Verificando acceso…" : discoveryNote}
          </p>
          {error && (
            <p role="alert" className="sf-notice sf-error">
              {error}
            </p>
          )}
          <button className="sf-button sf-primary" aria-disabled={Boolean(phase || retryUntil)}>
            Ingresar
            <ArrowRight size={18} />
          </button>
        </form>
      </section>
    </main>
  );
}
