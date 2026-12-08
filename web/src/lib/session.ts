const WELCOME_KEY = "quimioresponde:welcome_seen";

export function hasSeenWelcome(): boolean {
  try {
    return window.sessionStorage.getItem(WELCOME_KEY) === "1";
  } catch {
    // sessionStorage bloqueado: mostramos el modal igualmente.
    return false;
  }
}

export function markWelcomeSeen(): void {
  try {
    window.sessionStorage.setItem(WELCOME_KEY, "1");
  } catch {
    // Sin almacenamiento disponible no persistimos; el modal reaparece.
  }
}
