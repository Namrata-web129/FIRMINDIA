import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged,
  updateProfile,
  User as FirebaseUser
} from "firebase/auth";
import { auth } from "./firebase";

export interface Session {
  name: string;
  email: string;
  uid: string;
}

let currentSession: Session | null = null;
const sessionListeners = new Set<(s: Session | null) => void>();

const LOCAL_SESSION_KEY = "firmindia.localSession";

function saveLocalSession(session: Session | null) {
  if (typeof window !== "undefined") {
    if (session) {
      localStorage.setItem(LOCAL_SESSION_KEY, JSON.stringify(session));
    } else {
      localStorage.removeItem(LOCAL_SESSION_KEY);
    }
  }
}

function loadLocalSession(): Session | null {
  if (typeof window !== "undefined") {
    try {
      const saved = localStorage.getItem(LOCAL_SESSION_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  }
  return null;
}

// Load initial session
currentSession = loadLocalSession();

// Initialize session from observer
onAuthStateChanged(auth, (user) => {
  if (user) {
    currentSession = {
      name: user.displayName || "User",
      email: user.email || "",
      uid: user.uid
    };
    saveLocalSession(currentSession);
  } else {
    // Only clear if the current session is NOT a local fallback one
    if (currentSession && !currentSession.uid.startsWith("local-")) {
      currentSession = null;
      saveLocalSession(null);
    }
  }
  sessionListeners.forEach(l => l(currentSession));
});

export function getSession(): Session | null {
  return currentSession;
}

export async function signup(name: string, email: string, password: string): Promise<Session> {
  try {
    const cred = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(cred.user, { displayName: name });
    
    const session: Session = {
      name,
      email: cred.user.email || "",
      uid: cred.user.uid
    };
    currentSession = session;
    saveLocalSession(session);
    sessionListeners.forEach(l => l(currentSession));
    return session;
  } catch (error: any) {
    console.warn("Firebase signup failed, trying local fallback:", error);
    if (
      error.code === "auth/configuration-not-found" || 
      error.code === "auth/operation-not-allowed" ||
      error.code === "auth/invalid-api-key" ||
      error.message?.includes("configuration-not-found")
    ) {
      const session: Session = {
        name,
        email,
        uid: "local-" + Math.random().toString(36).substring(2, 11)
      };
      currentSession = session;
      saveLocalSession(session);
      sessionListeners.forEach(l => l(currentSession));
      return session;
    }
    throw error;
  }
}

export async function login(email: string, password: string): Promise<Session> {
  try {
    const cred = await signInWithEmailAndPassword(auth, email, password);
    const session: Session = {
      name: cred.user.displayName || "User",
      email: cred.user.email || "",
      uid: cred.user.uid
    };
    currentSession = session;
    saveLocalSession(session);
    sessionListeners.forEach(l => l(currentSession));
    return session;
  } catch (error: any) {
    console.warn("Firebase login failed, trying local fallback:", error);
    if (
      error.code === "auth/configuration-not-found" || 
      error.code === "auth/operation-not-allowed" ||
      error.code === "auth/invalid-api-key" ||
      error.message?.includes("configuration-not-found")
    ) {
      const session: Session = {
        name: email.split("@")[0].charAt(0).toUpperCase() + email.split("@")[0].slice(1),
        email,
        uid: "local-" + Math.random().toString(36).substring(2, 11)
      };
      currentSession = session;
      saveLocalSession(session);
      sessionListeners.forEach(l => l(currentSession));
      return session;
    }
    throw error;
  }
}

export async function logout() {
  try {
    await signOut(auth);
  } catch (err) {
    console.warn("Firebase signOut failed:", err);
  }
  currentSession = null;
  saveLocalSession(null);
  sessionListeners.forEach(l => l(null));
}

export function subscribeToAuth(callback: (s: Session | null) => void) {
  sessionListeners.add(callback);
  callback(currentSession);
  return () => sessionListeners.delete(callback);
}

// Recent questions - keep in localStorage for now as it's device-local convenience
const RECENT_KEY = "firmindia.recentQuestions";
export function getRecentQuestions(): string[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(RECENT_KEY) || "[]");
  } catch {
    return [];
  }
}
export function pushRecentQuestion(q: string) {
  if (typeof window === "undefined") return;
  const list = getRecentQuestions().filter((x) => x !== q);
  list.unshift(q);
  localStorage.setItem(RECENT_KEY, JSON.stringify(list.slice(0, 10)));
}
