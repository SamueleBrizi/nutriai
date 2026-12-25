/* useAppData.js — tutto lo stato persistente dell'app (profilo, pasti di oggi, acqua, storico).
   Salva SEMPRE in locale e, se disponibile, anche nel cloud dell'artifact; all'avvio ripristina da entrambi,
   così il profilo iniziale non viene più richiesto ad ogni apertura. */
import { useState, useEffect, useCallback, useRef } from "react";
import { todayKey } from "../utils/helpers.js";
import { loadProfile, saveProfile, loadMeals, saveMeals, loadWater, saveWater, loadHistory, requestPersistence } from "../utils/storage.js";
import { loadCloud, cloudSaveProfile, cloudSaveDay } from "../utils/cloudSync.js";

export function useAppData() {
  const [profile,setProfile]     = useState(loadProfile);
  const [dayKey,setDayKey]       = useState(todayKey);
  const [meals,setMeals]         = useState(() => loadMeals(todayKey()));
  const [glasses,setGlasses]     = useState(() => loadWater(todayKey()));
  const [history,setHistory]     = useState(loadHistory);
  const [booting,setBooting]     = useState(() => !loadProfile());   // senza profilo locale aspetto un attimo il cloud prima di mostrare il setup
  const [cloudReady,setCloudReady] = useState(false);
  const dayRef = useRef(dayKey);

  /* ripristino dal cloud all'avvio */
  useEffect(() => {
    requestPersistence();
    let alive = true;
    const bootTimer = setTimeout(() => { if (alive) setBooting(false); }, 4000);
    loadCloud().then(cloud => {
      if (!alive) return;
      if (cloud) {
        if (cloud.profile && !loadProfile()) { saveProfile(cloud.profile); setProfile(cloud.profile); }
        const today = todayKey();
        Object.entries(cloud.days).forEach(([day, d]) => {
          if (d.meals.length>0 && loadMeals(day).length===0) {
            saveMeals(day, d.meals);
            if (day===today) setMeals(prev => prev.length ? prev : d.meals);
          }
          if (day===today && d.water>0) setGlasses(prev => prev || d.water);
        });
        setHistory(loadHistory());
        setCloudReady(true);
      }
      setBooting(false);
    });
    return () => { alive = false; clearTimeout(bootTimer); };
  }, []);

  /* cambio giorno (app lasciata aperta o in background oltre la mezzanotte) */
  useEffect(() => {
    const check = () => {
      const k = todayKey();
      if (k !== dayRef.current) {
        dayRef.current = k;
        setDayKey(k); setMeals(loadMeals(k)); setGlasses(loadWater(k)); setHistory(loadHistory());
      }
    };
    document.addEventListener("visibilitychange", check);
    const t = setInterval(check, 60000);
    return () => { document.removeEventListener("visibilitychange", check); clearInterval(t); };
  }, []);

  /* salvataggio locale a ogni modifica */
  useEffect(() => { saveMeals(dayKey, meals); }, [meals, dayKey]);
  useEffect(() => { saveWater(dayKey, glasses); }, [glasses, dayKey]);

  /* salvataggio cloud (solo dopo aver letto il cloud, per non sovrascrivere dati esistenti) */
  useEffect(() => { if (cloudReady) cloudSaveDay(dayKey, meals, glasses); }, [meals, glasses, dayKey, cloudReady]);
  useEffect(() => { if (cloudReady && profile) cloudSaveProfile(profile); }, [profile, cloudReady]);

  const updateProfile = useCallback((p) => {
    const np = { ...p, setup:true };
    saveProfile(np);          // subito, in modo sincrono
    setProfile(np);
  }, []);
  const addMeal = useCallback((meal) => setMeals(prev => [...prev, meal]), []);
  const updateMeal = useCallback((meal) => setMeals(prev => prev.map(m => m.id===meal.id ? meal : m)), []);
  const deleteMeal = useCallback((id) => setMeals(prev => prev.filter(m => m.id!==id)), []);

  return { profile, updateProfile, dayKey, meals, addMeal, updateMeal, deleteMeal, glasses, setGlasses, history, booting, cloudReady };
}
