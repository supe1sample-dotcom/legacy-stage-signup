import { createClient } from "@supabase/supabase-js";
import { useState, useEffect, type FormEvent } from "react";

const columns = [
  ["registration_id", "ID"],
  ["participantName", "Participant"],
  ["classSection", "Class"],
  ["activity", "Activity"],
  ["participation", "Type"],
  ["contact", "Contact"],
  ["actDescription", "Act"],
  ["teamName", "Group"],
  ["teamMembers", "Members"],
  ["notes", "Notes"],
  ["created_at", "Submitted (IST)"],
] as const;
const dateFormat = new Intl.DateTimeFormat("en-IN", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Kolkata",
});

function readRow(row: unknown) {
  if (!row || typeof row !== "object") throw new Error("Invalid record");
  return columns.map(([key]) => {
    const value: unknown = Reflect.get(row, key);
    if (typeof value !== "string") return "—";
    return key === "created_at" ? dateFormat.format(new Date(value)) : value;
  });
}

const url: string = import.meta.env["VITE_SUPABASE_URL"];
const apikey: string = import.meta.env["VITE_SUPABASE_PUBLISHABLE_KEY"];

const client = createClient(url, apikey, {
  auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
});
export default function Admin() {
  const [rows, setRows] = useState<string[][] | null>(null);

  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const [factor, setFactor] = useState("");
  const [verified, setVerified] = useState(false);
  const [qr, setQr] = useState("");
  const [expires, setExpires] = useState(0);
  function clear() {
    setVerified(false);
    setRows(null);
    setFactor("");
    setQr("");
    setExpires(0);
    setError("");
    void client.auth.signOut({ scope: "local" }).catch(() => undefined);
  }
  useEffect(() => {
    if (!expires) return;
    const timeout = window.setTimeout(clear, Math.max(0, expires - Date.now()));
    function check() {
      if (Date.now() >= expires) clear();
    }
    document.addEventListener("visibilitychange", check);
    window.addEventListener("pagehide", clear);
    return () => {
      window.clearTimeout(timeout);
      window.removeEventListener("pagehide", clear);
      document.removeEventListener("visibilitychange", check);
    };
  }, [expires]);
  async function report() {
    const { data, error: problem } = await client.rpc("legacy_report");
    if (problem) throw problem;
    if (data === "mfa") {
      const result = await client.auth.mfa.listFactors();
      const id = result.data?.totp[0]?.id;
      if (!id) throw new Error("Factor missing");
      setFactor(id);
      return;
    }
    if (!data || !Array.isArray(data.entries) || !(data.seconds > 0)) throw new Error("Denied");
    setRows(data.entries.map(readRow));
    setExpires(Date.now() + data.seconds * 1000);
  }
  async function enroll() {
    setBusy(true);
    setError("");
    try {
      const { data, error: problem } = await client.auth.mfa.enroll({
        factorType: "totp",
        issuer: "LEGACY",
      });
      if (problem) throw problem;
      setQr(data.totp.qr_code);
      setFactor(data.id);
    } catch {
      setError("Could not start authenticator setup. Please sign in again.");
    } finally {
      setBusy(false);
    }
  }
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const form = new FormData(event.currentTarget);
    event.currentTarget.reset();
    setBusy(true);
    setError("");
    try {
      if (factor) {
        const code = form.get("code");
        if (typeof code !== "string") return;
        const { error: problem } = await client.auth.mfa.challengeAndVerify({
          factorId: factor,
          code,
        });
        if (problem) {
          setError("Code not accepted. Try a fresh code.");
          return;
        }
        setVerified(true);
        setFactor("");
        setQr("");
      } else {
        const response = await fetch(url + "/functions/v1/legacy-login", {
          method: "POST",
          headers: { apikey, "Content-Type": "application/json" },
          body: JSON.stringify({ passphrase: form.get("password") }),
          cache: "no-store",
          signal: AbortSignal.timeout(15000),
        });
        if (!response.ok) throw new Error("Request failed");
        const data = await response.json();
        if (data === "locked") {
          setError("Too many attempts. Try again in five minutes.");
          return;
        }
        if (data === "denied") {
          setError("Incorrect password.");
          return;
        }
        const { error: problem } = await client.auth.setSession(data);
        if (problem) throw problem;
        setExpires(Date.now() + 900000);
      }
      await report();
    } catch {
      clear();
      setError("Couldn’t load registrations. Please try again.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <main className="grid min-h-svh place-items-center bg-background p-4 sm:p-8">
      <meta name="robots" content="noindex,nofollow" />
      {rows && !factor ? (
        <section className="w-full min-w-0 self-start">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="label-caps">LEGACY</p>
              <h1 className="mt-2 font-display text-4xl">Registrations ({rows.length})</h1>
            </div>
            {!verified && (
              <button className="btn-legacy" disabled={busy} onClick={enroll}>
                Set up authenticator
              </button>
            )}
            <button className="btn-legacy" onClick={clear}>
              Sign out
            </button>
          </div>
          {error && <p role="alert">{error}</p>}
          <div className="overflow-auto border border-border max-h-[75dvh]">
            <table aria-label="Activity registrations" className="w-full text-left text-sm">
              <thead className="sticky top-0 bg-burgundy text-gold">
                <tr>
                  {columns.map(([key, label]) => (
                    <th key={key} scope="col" className="whitespace-nowrap px-4 py-3">
                      {label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row[0]} className="border-t border-border odd:bg-surface">
                    {columns.map(([key], index) => (
                      <td
                        key={key}
                        className="max-w-xs min-w-32 whitespace-pre-wrap wrap-anywhere px-4 py-3 align-top first:text-gold"
                      >
                        {row[index]}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ) : (
        <form
          method="post"
          onSubmit={submit}
          className="w-full max-w-sm border border-gold/30 bg-surface p-7"
        >
          <p className="label-caps">LEGACY</p>
          <h1 className="mt-2 mb-7 font-display text-4xl">Admin sign in</h1>

          {factor ? (
            <>
              {qr && (
                <>
                  <p className="my-4">
                    Scan with your authenticator app. Keep access to this app for future sign-ins.
                  </p>
                  <img className="w-full" src={qr} alt="Authenticator setup QR code" />
                </>
              )}
              <label className="block mt-4">
                Authenticator code
                <input
                  className="field-legacy"
                  name="code"
                  autoComplete="one-time-code"
                  inputMode="numeric"
                  required
                  pattern="[0-9]{6}"
                />
              </label>
              <button type="button" className="mt-3 text-gold" onClick={clear}>
                Cancel and sign out
              </button>
            </>
          ) : (
            <label className="mt-5 block text-sm">
              Password
              <input
                type="password"
                required
                autoComplete="current-password"
                name="password"
                className="field-legacy mt-2"
              />
            </label>
          )}
          {error && (
            <p role="alert" className="mt-4 text-sm text-destructive">
              {error}
            </p>
          )}
          <button disabled={busy} className="btn-legacy btn-legacy-solid mt-6 w-full" type="submit">
            {busy ? "Signing in…" : "Sign in"}
          </button>
        </form>
      )}
    </main>
  );
}
