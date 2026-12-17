"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createDefaultDocument } from "@/lib/ui/editor-document";
import type { UiDocument } from "@/lib/ui/schema";
import { supabaseBrowser } from "@/lib/supabase/client";
import { useAuthUser } from "@/lib/supabase/use-auth";
import { cloudProjectPayload, parseCloudDocument } from "./project-document";

type ProjectSummary = { id: string; name: string; updated_at: string };
type ProjectRow = ProjectSummary & { document_json: unknown };
type CloudStatus = "local" | "loading" | "pending" | "saving" | "saved" | "error";

function sameDocument(first: UiDocument, second: UiDocument) {
  return JSON.stringify(first) === JSON.stringify(second);
}

function failureMessage(error: unknown) {
  return error instanceof Error ? error.message : "Erro ao sincronizar o projeto.";
}

export function useCloudProjects(document: UiDocument, onOpen: (next: UiDocument) => void) {
  const { user, loading: authLoading } = useAuthUser();
  const [projects, setProjects] = useState<ProjectSummary[]>([]);
  const [projectId, setProjectId] = useState<string | null>(null);
  const [status, setStatus] = useState<CloudStatus>("local");
  const [error, setError] = useState<string | null>(null);
  const [listLoading, setListLoading] = useState(false);

  const userRef = useRef(user);
  const documentRef = useRef(document);
  const onOpenRef = useRef(onOpen);
  const projectIdRef = useRef<string | null>(null);
  const lastSavedRef = useRef<string | null>(null);
  const savePromiseRef = useRef<Promise<boolean> | null>(null);
  const lastUserIdRef = useRef<string | null>(null);

  useEffect(() => {
    userRef.current = user;
    documentRef.current = document;
    onOpenRef.current = onOpen;
    projectIdRef.current = projectId;
  }, [user, document, onOpen, projectId]);

  useEffect(() => {
    let cancelled = false;
    const userId = user?.id ?? null;
    if (lastUserIdRef.current && lastUserIdRef.current !== userId) {
      const blank = createDefaultDocument();
      onOpenRef.current(blank);
      documentRef.current = blank;
    }
    lastUserIdRef.current = userId;
    projectIdRef.current = null;
    lastSavedRef.current = null;
    setProjectId(null);
    setProjects([]);
    setError(null);
    setStatus("local");

    if (!userId) return;
    setListLoading(true);
    void supabaseBrowser().from("ui_projects")
      .select("id,name,updated_at")
      .eq("owner_id", userId)
      .order("updated_at", { ascending: false })
      .limit(100)
      .then(({ data, error: queryError }) => {
        if (cancelled) return;
        if (queryError) {
          setError(queryError.message);
          setStatus("error");
        } else {
          setProjects((data ?? []) as ProjectSummary[]);
        }
        setListLoading(false);
      });
    return () => { cancelled = true; };
  }, [user?.id]);

  const saveNow = useCallback(async (documentOverride?: UiDocument): Promise<boolean> => {
    if (savePromiseRef.current) {
      const completed = await savePromiseRef.current;
      if (!completed) return false;
      if (documentOverride && JSON.stringify(documentOverride) !== lastSavedRef.current) return saveNow(documentOverride);
      return true;
    }
    const currentUser = userRef.current;
    const currentDoc = documentOverride ?? documentRef.current;
    const currentId = projectIdRef.current;
    if (!currentUser) {
      setError("Entre com Google para salvar na nuvem.");
      return false;
    }
    const signature = JSON.stringify(currentDoc);
    if (currentId && signature === lastSavedRef.current) return true;
    const task = (async (): Promise<boolean> => {
      setError(null);
      setStatus("saving");
      try {
        const payload = cloudProjectPayload(currentDoc);
        const client = supabaseBrowser();
        const query = currentId
          ? client.from("ui_projects").update(payload).eq("id", currentId).eq("owner_id", currentUser.id)
          : client.from("ui_projects").insert({ ...payload, owner_id: currentUser.id });
        const { data, error: queryError } = await query.select("id,name,updated_at").single();
        if (queryError) throw queryError;
        const saved = data as ProjectSummary;
        lastSavedRef.current = signature;
        projectIdRef.current = saved.id;
        setProjectId(saved.id);
        setProjects((previous) => [saved, ...previous.filter((item) => item.id !== saved.id)]
          .sort((a, b) => b.updated_at.localeCompare(a.updated_at)).slice(0, 100));
        if (documentRef.current === currentDoc) {
          setStatus("saved");
        } else {
          setStatus("pending");
          window.setTimeout(() => {
            if (projectIdRef.current === saved.id) void saveNow();
          }, 1100);
        }
        return true;
      } catch (cause) {
        setError(failureMessage(cause));
        setStatus("error");
        return false;
      }
    })();
    savePromiseRef.current = task;
    try { return await task; }
    finally { savePromiseRef.current = null; }
  }, []);

  useEffect(() => {
    if (!user || !projectId) return;
    if (JSON.stringify(document) === lastSavedRef.current) return;
    setStatus("pending");
    const timeout = window.setTimeout(() => { void saveNow(); }, 1800);
    return () => window.clearTimeout(timeout);
  }, [document, projectId, user, saveNow]);

  const flushBeforeSwitch = useCallback(async () => {
    const currentId = projectIdRef.current;
    if (currentId && JSON.stringify(documentRef.current) !== lastSavedRef.current) {
      if (!await saveNow()) return false;
      // An edit may have occurred during the request; don't discard it.
      if (JSON.stringify(documentRef.current) !== lastSavedRef.current && !await saveNow()) return false;
      return JSON.stringify(documentRef.current) === lastSavedRef.current;
    }
    if (!currentId && !sameDocument(documentRef.current, createDefaultDocument())) {
      return window.confirm("O projeto local ainda não foi salvo. Deseja descartá-lo?");
    }
    return true;
  }, [saveNow]);

  const openProject = useCallback(async (id: string) => {
    if (!userRef.current || !id || id === projectIdRef.current) return;
    if (!await flushBeforeSwitch()) return;
    setStatus("loading");
    setError(null);
    const { data, error: queryError } = await supabaseBrowser().from("ui_projects")
      .select("id,name,updated_at,document_json").eq("id", id)
      .eq("owner_id", userRef.current.id).single();
    if (queryError) { setError(queryError.message); setStatus("error"); return; }
    try {
      const saved = data as ProjectRow;
      const opened = parseCloudDocument(saved.document_json);
      documentRef.current = opened;
      onOpenRef.current(opened);
      projectIdRef.current = saved.id;
      lastSavedRef.current = JSON.stringify(opened);
      setProjectId(saved.id);
      setStatus("saved");
    } catch (cause) {
      setError(failureMessage(cause));
      setStatus("error");
    }
  }, [flushBeforeSwitch]);

  const newProject = useCallback(async () => {
    if (!await flushBeforeSwitch()) return;
    const blank = createDefaultDocument();
    documentRef.current = blank;
    onOpenRef.current(blank);
    projectIdRef.current = null;
    lastSavedRef.current = null;
    setProjectId(null);
    setStatus("local");
    setError(null);
  }, [flushBeforeSwitch]);

  const deleteProject = useCallback(async () => {
    const currentId = projectIdRef.current;
    const currentUser = userRef.current;
    if (!currentId || !currentUser ||
      !window.confirm("Excluir este projeto da nuvem permanentemente?")) return;
    const { error: queryError } = await supabaseBrowser().from("ui_projects")
      .delete().eq("id", currentId).eq("owner_id", currentUser.id);
    if (queryError) { setError(queryError.message); setStatus("error"); return; }
    setProjects((previous) => previous.filter((item) => item.id !== currentId));
    const blank = createDefaultDocument();
    documentRef.current = blank;
    onOpenRef.current(blank);
    projectIdRef.current = null;
    lastSavedRef.current = null;
    setProjectId(null);
    setError(null);
    setStatus("local");
  }, []);

  return {
    user, authLoading, projects, projectId, status, error, listLoading,
    saveNow, openProject, newProject, deleteProject,
    statusLabel: status === "local" ? "Local" : status === "loading" ? "Abrindo…"
      : status === "pending" ? "Pendente" : status === "saving" ? "Salvando…"
      : status === "saved" ? "Salvo na nuvem" : "Erro ao salvar"
  };
}
