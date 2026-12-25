"use client";

import { useSyncExternalStore } from "react";

export type Lang = "th" | "en";

/** ชื่อเดียวกับใน LANG_SCRIPT ของ app/layout.tsx */
const STORAGE_KEY = "lang";
const listeners = new Set<() => void>();

const currentLang = (): Lang => (document.documentElement.lang === "en" ? "en" : "th");

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function setLang(lang: Lang) {
  document.documentElement.lang = lang;
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // เก็บไม่ได้ก็ยังสลับภาษาได้ แค่ไม่จำไว้ครั้งหน้า
  }
  listeners.forEach((listener) => listener());
}

export const useLang = () => useSyncExternalStore(subscribe, currentLang, (): Lang => "th");

/** สำหรับ aria-label ข้อความที่มองเห็นใช้ <T> */
export function useT() {
  const lang = useLang();
  return (th: string, en: string) => (lang === "en" ? en : th);
}
