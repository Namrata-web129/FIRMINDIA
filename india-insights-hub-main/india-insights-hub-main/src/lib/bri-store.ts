import { useSyncExternalStore } from "react";
import type { AgentResult } from "@/lib/firmindia-mock";
import { 
  collection, 
  addDoc, 
  query, 
  where, 
  orderBy, 
  onSnapshot, 
  deleteDoc, 
  doc, 
  getDocs,
  writeBatch
} from "firebase/firestore";
import { db, auth } from "./firebase";
import { getSession, subscribeToAuth } from "./firmindia-auth";

export interface ReportEntry {
  id: string;
  question: string;
  result: AgentResult;
  createdAt: string;
  userId: string;
}

const listeners = new Set<() => void>();
let cachedReports: ReportEntry[] = [];
let unsubscribeFirestore: (() => void) | null = null;

const LOCAL_REPORTS_KEY = "firmindia.localReports";

function getLocalReports(userId: string): ReportEntry[] {
  if (typeof window === "undefined") return [];
  try {
    const all = JSON.parse(localStorage.getItem(LOCAL_REPORTS_KEY) || "[]");
    return all.filter((r: any) => r.userId === userId);
  } catch {
    return [];
  }
}

function saveLocalReport(entry: ReportEntry) {
  if (typeof window === "undefined") return;
  try {
    const all = JSON.parse(localStorage.getItem(LOCAL_REPORTS_KEY) || "[]");
    all.unshift(entry);
    localStorage.setItem(LOCAL_REPORTS_KEY, JSON.stringify(all));
  } catch (err) {
    console.error("Failed to save local report:", err);
  }
}

function removeLocalReport(id: string) {
  if (typeof window === "undefined") return;
  try {
    const all = JSON.parse(localStorage.getItem(LOCAL_REPORTS_KEY) || "[]");
    const filtered = all.filter((r: any) => r.id !== id);
    localStorage.setItem(LOCAL_REPORTS_KEY, JSON.stringify(filtered));
  } catch (err) {
    console.error("Failed to remove local report:", err);
  }
}

function clearLocalReports(userId: string) {
  if (typeof window === "undefined") return;
  try {
    const all = JSON.parse(localStorage.getItem(LOCAL_REPORTS_KEY) || "[]");
    const filtered = all.filter((r: any) => r.userId !== userId);
    localStorage.setItem(LOCAL_REPORTS_KEY, JSON.stringify(filtered));
  } catch (err) {
    console.error("Failed to clear local reports:", err);
  }
}

// Listen for Session changes
subscribeToAuth((session) => {
  if (unsubscribeFirestore) {
    unsubscribeFirestore();
    unsubscribeFirestore = null;
  }

  if (session) {
    if (session.uid.startsWith("local-")) {
      cachedReports = getLocalReports(session.uid);
      listeners.forEach((l) => l());
    } else {
      const q = query(
        collection(db, "reports"),
        where("userId", "==", session.uid),
        orderBy("createdAt", "desc")
      );

      unsubscribeFirestore = onSnapshot(q, (snapshot) => {
        cachedReports = snapshot.docs.map((d) => ({
          id: d.id,
          ...d.data()
        })) as ReportEntry[];
        listeners.forEach((l) => l());
      }, (err) => {
        console.error("Firestore snapshot error, falling back to local storage:", err);
        cachedReports = getLocalReports(session.uid);
        listeners.forEach((l) => l());
      });
    }
  } else {
    cachedReports = [];
    listeners.forEach((l) => l());
  }
});

function getSnapshot() {
  return cachedReports;
}

function subscribe(fn: () => void) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function useReports(): ReportEntry[] {
  return useSyncExternalStore(subscribe, getSnapshot, () => []);
}

export async function addReport(question: string, result: AgentResult) {
  const session = getSession();
  if (!session) throw new Error("Must be logged in to save reports.");

  const entry: ReportEntry = {
    id: "rep-" + Math.random().toString(36).substring(2, 11),
    userId: session.uid,
    question,
    result,
    createdAt: new Date().toISOString(),
  };

  if (session.uid.startsWith("local-")) {
    saveLocalReport(entry);
    cachedReports = [entry, ...cachedReports];
    listeners.forEach((l) => l());
  } else {
    try {
      const { id, ...firestoreEntry } = entry;
      await addDoc(collection(db, "reports"), firestoreEntry);
    } catch (err) {
      console.warn("Failed to save to Firestore, saving locally:", err);
      saveLocalReport(entry);
      cachedReports = [entry, ...cachedReports];
      listeners.forEach((l) => l());
    }
  }
}

export async function removeReport(id: string) {
  const session = getSession();
  if (!session) return;

  if (session.uid.startsWith("local-") || id.startsWith("rep-")) {
    removeLocalReport(id);
    cachedReports = cachedReports.filter((r) => r.id !== id);
    listeners.forEach((l) => l());
  } else {
    try {
      await deleteDoc(doc(db, "reports", id));
    } catch (err) {
      console.warn("Failed to delete from Firestore, deleting locally:", err);
      removeLocalReport(id);
      cachedReports = cachedReports.filter((r) => r.id !== id);
      listeners.forEach((l) => l());
    }
  }
}

export async function clearReports() {
  const session = getSession();
  if (!session) return;

  if (session.uid.startsWith("local-")) {
    clearLocalReports(session.uid);
    cachedReports = [];
    listeners.forEach((l) => l());
  } else {
    try {
      const q = query(collection(db, "reports"), where("userId", "==", session.uid));
      const snapshot = await getDocs(q);
      
      const batch = writeBatch(db);
      snapshot.docs.forEach((d) => batch.delete(d.ref));
      await batch.commit();
      
      clearLocalReports(session.uid);
      cachedReports = [];
      listeners.forEach((l) => l());
    } catch (err) {
      console.warn("Failed to clear Firestore reports, clearing locally:", err);
      clearLocalReports(session.uid);
      cachedReports = [];
      listeners.forEach((l) => l());
    }
  }
}
