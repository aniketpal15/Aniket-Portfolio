"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Github,
  Globe,
  Home,
  Lock,
  Plus,
  RotateCw,
  Search,
  Terminal,
} from "lucide-react";
import {
  FEATURED_SHOWCASE_PROJECTS,
  type ShowcaseProject,
} from "@/data/portfolio";

interface MonitorShowcase3DProps {
  activeProject: ShowcaseProject;
  onSelectProject: (index: number) => void;
}

interface BrowserPage {
  url: string;
  title: string;
  mode: "iframe" | "preview" | "search";
  project?: ShowcaseProject;
  query?: string;
}

function getTargetUrl(project: ShowcaseProject): string {
  if (project.deployUrl.includes("streamlit.app")) {
    return `${project.deployUrl.replace(/\/$/, "")}/?embed=true`;
  }
  return project.deployUrl;
}

function makeProjectPage(project: ShowcaseProject): BrowserPage {
  return {
    url: project.deployUrl,
    title: project.title,
    mode: project.iframeSupported ? "iframe" : "preview",
    project,
  };
}

function MonitorRig({
  pointer,
}: {
  pointer: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const rigRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!rigRef.current) return;
    const t = state.clock.elapsedTime;
    const targetRotY = pointer.current.x * 0.08 + Math.sin(t * 0.6) * 0.01;
    const targetRotX = -pointer.current.y * 0.05 + Math.cos(t * 0.5) * 0.008;
    rigRef.current.rotation.y = THREE.MathUtils.lerp(
      rigRef.current.rotation.y,
      targetRotY,
      0.08
    );
    rigRef.current.rotation.x = THREE.MathUtils.lerp(
      rigRef.current.rotation.x,
      targetRotX,
      0.08
    );
  });

  return (
    <group ref={rigRef} position={[0, 0.18, 0]}>
      {/* Main Studio Display Chassis */}
      <RoundedBox
        args={[4.88, 3.06, 0.16]}
        radius={0.09}
        smoothness={6}
        position={[0, 0.35, 0]}
      >
        <meshStandardMaterial
          color="#131622"
          metalness={0.86}
          roughness={0.26}
        />
      </RoundedBox>

      {/* Inner Dark Bezel */}
      <RoundedBox
        args={[4.68, 2.86, 0.04]}
        radius={0.06}
        smoothness={4}
        position={[0, 0.35, 0.07]}
      >
        <meshStandardMaterial
          color="#05070d"
          metalness={0.4}
          roughness={0.45}
        />
      </RoundedBox>

      {/* Subtle Cyan Edge Accent Strip on Bottom Chin */}
      <mesh position={[0, -1.12, 0.085]}>
        <boxGeometry args={[0.88, 0.014, 0.01]} />
        <meshBasicMaterial color="#00f0ff" transparent opacity={0.75} />
      </mesh>

      {/* Metallic Neck */}
      <RoundedBox
        args={[0.38, 0.8, 0.09]}
        radius={0.02}
        smoothness={4}
        position={[0, -1.48, -0.06]}
      >
        <meshStandardMaterial
          color="#1d2233"
          metalness={0.9}
          roughness={0.22}
        />
      </RoundedBox>

      {/* Sculpted Stand Base */}
      <RoundedBox
        args={[1.65, 0.08, 0.9]}
        radius={0.03}
        smoothness={4}
        position={[0, -1.9, 0.12]}
      >
        <meshStandardMaterial
          color="#171b29"
          metalness={0.88}
          roughness={0.24}
        />
      </RoundedBox>
    </group>
  );
}

export default function MonitorShowcase3D({
  activeProject,
  onSelectProject,
}: MonitorShowcase3DProps) {
  const pointer = useRef({ x: 0, y: 0 });
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const [history, setHistory] = useState<BrowserPage[]>(() => [
    makeProjectPage(activeProject),
  ]);
  const [historyIdx, setHistoryIdx] = useState(0);
  const [omnibox, setOmnibox] = useState(activeProject.deployUrl);
  const [reloadNonce, setReloadNonce] = useState(0);
  const [iframeLoading, setIframeLoading] = useState(true);

  const currentPage = history[historyIdx] ?? makeProjectPage(activeProject);

  // Sync Chrome screen whenever activeProject changes on the left selector
  useEffect(() => {
    const next = makeProjectPage(activeProject);
    setHistory((prev) => {
      const sliced = prev.slice(0, historyIdx + 1);
      const last = sliced[sliced.length - 1];
      if (last && last.url === next.url && last.mode === next.mode) {
        return sliced;
      }
      const updated = [...sliced, next];
      setHistoryIdx(updated.length - 1);
      return updated;
    });
    setOmnibox(next.url);
    setIframeLoading(next.mode === "iframe");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeProject.id]);

  const pushPage = (page: BrowserPage) => {
    setHistory((prev) => {
      const next = [...prev.slice(0, historyIdx + 1), page];
      setHistoryIdx(next.length - 1);
      return next;
    });
    setOmnibox(page.url);
    setIframeLoading(page.mode === "iframe");
  };

  const handleOmniboxSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const raw = omnibox.trim();
    if (!raw) return;

    const matchedIdx = FEATURED_SHOWCASE_PROJECTS.findIndex(
      (p) =>
        raw.toLowerCase() === p.deployUrl.toLowerCase() ||
        raw.toLowerCase() === p.githubUrl.toLowerCase()
    );
    if (matchedIdx !== -1) {
      onSelectProject(matchedIdx);
      return;
    }

    const looksLikeUrl =
      raw.startsWith("http://") ||
      raw.startsWith("https://") ||
      (!raw.includes(" ") && raw.includes("."));

    if (looksLikeUrl) {
      const normalized = raw.startsWith("http") ? raw : `https://${raw}`;
      const blockedHost =
        normalized.includes("github.com") ||
        normalized.includes("google.com") ||
        normalized.includes("blue-mug-cafe.vercel.app");

      pushPage({
        url: normalized,
        title: normalized.replace(/^https?:\/\//, "").split("/")[0],
        mode: blockedHost ? "search" : "iframe",
        query: normalized,
      });
    } else {
      pushPage({
        url: `https://www.google.com/search?q=${encodeURIComponent(raw)}`,
        title: `${raw} - Search`,
        mode: "search",
        query: raw,
      });
    }
  };

  const canGoBack = historyIdx > 0;
  const canGoForward = historyIdx < history.length - 1;

  const goBack = () => {
    if (!canGoBack) return;
    const nextIdx = historyIdx - 1;
    setHistoryIdx(nextIdx);
    setOmnibox(history[nextIdx].url);
    setIframeLoading(history[nextIdx].mode === "iframe");
  };

  const goForward = () => {
    if (!canGoForward) return;
    const nextIdx = historyIdx + 1;
    setHistoryIdx(nextIdx);
    setOmnibox(history[nextIdx].url);
    setIframeLoading(history[nextIdx].mode === "iframe");
  };

  const goHome = () => {
    pushPage(makeProjectPage(activeProject));
  };

  const openNewTab = () => {
    pushPage({
      url: "google://search",
      title: "New Tab",
      mode: "search",
      query: "",
    });
  };

  const searchResults = useMemo(() => {
    const q = (currentPage.query || "").toLowerCase();
    if (!q || q.startsWith("http")) {
      return FEATURED_SHOWCASE_PROJECTS.slice(0, 5);
    }
    const filtered = FEATURED_SHOWCASE_PROJECTS.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.language.toLowerCase().includes(q) ||
        p.stack.some((s) => s.toLowerCase().includes(q))
    );
    return filtered.length > 0 ? filtered : FEATURED_SHOWCASE_PROJECTS.slice(0, 4);
  }, [currentPage.query]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    pointer.current.x = nx;
    pointer.current.y = ny;
    setTilt({ rx: -ny * 2.86, ry: nx * 4.58 });
  };

  const handleMouseLeave = () => {
    pointer.current.x = 0;
    pointer.current.y = 0;
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        width: "100%",
        height: "580px",
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* 3D Monitor Chassis & Stand Canvas */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          zIndex: 1,
        }}
      >
        <Canvas
          dpr={[1, 2]}
          camera={{ position: [0, 0.15, 7.9], fov: 36 }}
          gl={{ antialias: true, alpha: true }}
        >
          <ambientLight intensity={0.85} />
          <directionalLight
            position={[4, 5, 6]}
            intensity={1.7}
            color="#f8fafc"
          />
          <spotLight
            position={[-5, 3, 4]}
            intensity={2.2}
            angle={0.55}
            penumbra={0.85}
            color="#00f0ff"
          />
          <pointLight position={[4, -2, 3]} intensity={1.4} color="#4c35de" />

          <Suspense fallback={null}>
            <MonitorRig pointer={pointer} />
          </Suspense>
        </Canvas>
      </div>

      {/* Crisp Interactive Chrome Browser Fitted Edge-to-Edge Inside the 3D Monitor Bezel */}
      <div
        style={{
          position: "absolute",
          top: "calc(50% - 43px)",
          left: "50%",
          zIndex: 2,
          width: "92.2%",
          height: "338px",
          borderRadius: "8px",
          overflow: "hidden",
          background: "#0b0d14",
          border: "1px solid rgba(0, 240, 255, 0.22)",
          boxShadow: "0 0 28px rgba(0, 240, 255, 0.1)",
          display: "flex",
          flexDirection: "column",
          fontFamily: "Inter, system-ui, -apple-system, sans-serif",
          color: "#f8fafc",
          transform: `translate(-50%, -50%) perspective(903px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transition: "transform 0.16s ease-out",
        }}
      >
        {/* Chrome Top Tab Bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            height: "28px",
            padding: "0 10px",
            background: "#131622",
            borderBottom: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <div style={{ display: "flex", gap: "5px" }}>
              <span
                style={{
                  width: 9,
                  height: 9,
                  borderRadius: "50%",
                  background: "#ff5f57",
                  display: "inline-block",
                }}
              />
              <span
                style={{
                  width: 9,
                  height: 9,
                  borderRadius: "50%",
                  background: "#febc2e",
                  display: "inline-block",
                }}
              />
              <span
                style={{
                  width: 9,
                  height: 9,
                  borderRadius: "50%",
                  background: "#28c840",
                  display: "inline-block",
                }}
              />
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "6px",
                background: "#1c2133",
                padding: "4px 12px",
                borderRadius: "7px 7px 0 0",
                fontSize: "11px",
                fontWeight: 500,
                color: "#f1f5f9",
                maxWidth: "220px",
                borderTop: "1px solid rgba(0, 240, 255, 0.35)",
              }}
            >
              <Globe size={11} color="#00f0ff" />
              <span
                style={{
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                {currentPage.title}
              </span>
            </div>

            <button
              type="button"
              onClick={openNewTab}
              title="New Chrome Tab / Search"
              style={{
                background: "transparent",
                border: "none",
                color: "#94a3b8",
                cursor: "pointer",
                padding: "3px",
                display: "flex",
                alignItems: "center",
              }}
            >
              <Plus size={13} />
            </button>
          </div>

          <span
            style={{
              fontSize: "9px",
              fontFamily: "monospace",
              letterSpacing: "0.08em",
              color: "#00f0ff",
              opacity: 0.8,
            }}
          >
            CHROME // LIVE SANDBOX
          </span>
        </div>

        {/* Chrome Navigation & Omnibox */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "6px",
            height: "32px",
            padding: "0 8px",
            background: "#1c2133",
            borderBottom: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <button
            type="button"
            onClick={goBack}
            disabled={!canGoBack}
            title="Back"
            style={{
              background: "transparent",
              border: "none",
              color: canGoBack ? "#e2e8f0" : "#475569",
              cursor: canGoBack ? "pointer" : "default",
              padding: "4px",
              display: "flex",
            }}
          >
            <ArrowLeft size={14} />
          </button>
          <button
            type="button"
            onClick={goForward}
            disabled={!canGoForward}
            title="Forward"
            style={{
              background: "transparent",
              border: "none",
              color: canGoForward ? "#e2e8f0" : "#475569",
              cursor: canGoForward ? "pointer" : "default",
              padding: "4px",
              display: "flex",
            }}
          >
            <ArrowRight size={14} />
          </button>
          <button
            type="button"
            onClick={() => {
              setReloadNonce((n) => n + 1);
              if (currentPage.mode === "iframe") setIframeLoading(true);
            }}
            title="Reload"
            style={{
              background: "transparent",
              border: "none",
              color: "#e2e8f0",
              cursor: "pointer",
              padding: "4px",
              display: "flex",
            }}
          >
            <RotateCw size={13} />
          </button>
          <button
            type="button"
            onClick={goHome}
            title="Return to Selected Project"
            style={{
              background: "transparent",
              border: "none",
              color: "#e2e8f0",
              cursor: "pointer",
              padding: "4px",
              display: "flex",
            }}
          >
            <Home size={13} />
          </button>

          <form
            onSubmit={handleOmniboxSubmit}
            style={{
              flex: 1,
              display: "flex",
              alignItems: "center",
              gap: "6px",
              background: "#0b0e17",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "9999px",
              padding: "4px 10px",
            }}
          >
            <Lock size={11} color="#22c55e" />
            <input
              type="text"
              value={omnibox}
              onChange={(e) => setOmnibox(e.target.value)}
              placeholder="Search Google or type a URL..."
              style={{
                flex: 1,
                background: "transparent",
                border: "none",
                outline: "none",
                color: "#e2e8f0",
                fontSize: "11px",
                fontFamily: "monospace",
              }}
            />
          </form>

          <a
            href={
              currentPage.url.startsWith("http")
                ? currentPage.url
                : activeProject.deployUrl
            }
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "4px",
              padding: "4px 9px",
              borderRadius: "9999px",
              background: "rgba(0, 240, 255, 0.12)",
              border: "1px solid rgba(0, 240, 255, 0.35)",
              color: "#00f0ff",
              fontSize: "10px",
              fontWeight: 600,
              textDecoration: "none",
              whiteSpace: "nowrap",
            }}
          >
            <span>Open</span>
            <ExternalLink size={10} />
          </a>
        </div>

        {/* Bookmarks Quick Strip */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "4px",
            height: "22px",
            padding: "0 8px",
            background: "#161a29",
            borderBottom: "1px solid rgba(255,255,255,0.05)",
            overflowX: "auto",
            scrollbarWidth: "none",
          }}
        >
          {FEATURED_SHOWCASE_PROJECTS.map((proj, idx) => {
            const isSel =
              proj.id === activeProject.id && currentPage.mode !== "search";
            return (
              <button
                key={proj.id}
                type="button"
                onClick={() => onSelectProject(idx)}
                style={{
                  background: isSel
                    ? "rgba(0, 240, 255, 0.14)"
                    : "transparent",
                  border: isSel
                    ? "1px solid rgba(0, 240, 255, 0.35)"
                    : "1px solid transparent",
                  borderRadius: "5px",
                  padding: "1px 7px",
                  color: isSel ? "#00f0ff" : "#94a3b8",
                  fontSize: "10px",
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                }}
              >
                {proj.title}
              </button>
            );
          })}
        </div>

        {/* Browser Content Area */}
        <div
          style={{
            flex: 1,
            position: "relative",
            background: "#070910",
            overflow: "hidden",
          }}
        >
          {currentPage.mode === "iframe" ? (
            <>
              {iframeLoading && (
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "8px",
                    background: "#070910",
                    zIndex: 2,
                    color: "#94a3b8",
                    fontSize: "12px",
                    fontFamily: "monospace",
                  }}
                >
                  <Globe size={20} color="#00f0ff" />
                  <span>Loading {currentPage.url}...</span>
                </div>
              )}
              <iframe
                key={`${currentPage.url}-${reloadNonce}`}
                src={
                  currentPage.project
                    ? getTargetUrl(currentPage.project)
                    : currentPage.url
                }
                title={currentPage.title}
                onLoad={() => setIframeLoading(false)}
                style={{
                  width: "235%",
                  height: "235%",
                  transform: "scale(0.4255)",
                  transformOrigin: "0 0",
                  border: "none",
                  background: "#ffffff",
                }}
                sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
              />
            </>
          ) : currentPage.mode === "preview" && currentPage.project ? (
            <div
              style={{
                height: "100%",
                padding: "20px 24px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                background:
                  "radial-gradient(circle at 80% 18%, rgba(76, 53, 222, 0.22), transparent 55%), radial-gradient(circle at 15% 85%, rgba(0, 240, 255, 0.12), transparent 55%), #070910",
              }}
            >
              <div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginBottom: "10px",
                  }}
                >
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "6px",
                      fontSize: "10px",
                      fontFamily: "monospace",
                      color: "#00f0ff",
                      background: "rgba(0, 240, 255, 0.08)",
                      border: "1px solid rgba(0, 240, 255, 0.25)",
                      padding: "4px 10px",
                      borderRadius: "9999px",
                    }}
                  >
                    <Terminal size={11} />
                    <span>
                      {currentPage.project.category} •{" "}
                      {currentPage.project.language}
                    </span>
                  </span>

                  <span
                    style={{
                      fontSize: "10px",
                      fontFamily: "monospace",
                      color: "#94a3b8",
                    }}
                  >
                    {currentPage.project.deployUrl.includes("github.com")
                      ? "GITHUB REPO"
                      : "LIVE DEPLOY"}
                  </span>
                </div>

                <h3
                  style={{
                    fontSize: "22px",
                    fontWeight: 700,
                    margin: "0 0 8px",
                    letterSpacing: "-0.02em",
                    color: "#ffffff",
                  }}
                >
                  {currentPage.project.title}
                </h3>

                <p
                  style={{
                    fontSize: "12.5px",
                    lineHeight: 1.5,
                    color: "#cbd5e1",
                    margin: "0 0 12px",
                  }}
                >
                  {currentPage.project.description}
                </p>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "8px",
                    marginBottom: "12px",
                  }}
                >
                  {currentPage.project.highlights.map((h) => (
                    <div
                      key={h}
                      style={{
                        padding: "9px 11px",
                        borderRadius: "8px",
                        background: "rgba(255,255,255,0.03)",
                        border: "1px solid rgba(255,255,255,0.08)",
                        fontSize: "11px",
                        color: "#e2e8f0",
                      }}
                    >
                      ◆ {h}
                    </div>
                  ))}
                </div>

                <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                  {currentPage.project.stack.map((tech) => (
                    <span
                      key={tech}
                      style={{
                        padding: "3px 9px",
                        borderRadius: "9999px",
                        background: "#131726",
                        border: "1px solid rgba(255,255,255,0.1)",
                        fontSize: "10.5px",
                        fontFamily: "monospace",
                        color: "#94a3b8",
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div style={{ display: "flex", gap: "10px" }}>
                <a
                  href={currentPage.project.deployUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                    padding: "8px 16px",
                    borderRadius: "9999px",
                    background: "#ffffff",
                    color: "#05070d",
                    fontSize: "11.5px",
                    fontWeight: 700,
                    textDecoration: "none",
                  }}
                >
                  <span>
                    {currentPage.project.deployUrl.includes("github.com")
                      ? "Open Repository on GitHub"
                      : "Launch Live Website"}
                  </span>
                  <ExternalLink size={12} />
                </a>

                <a
                  href={currentPage.project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                    padding: "8px 16px",
                    borderRadius: "9999px",
                    background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(255,255,255,0.14)",
                    color: "#f8fafc",
                    fontSize: "11.5px",
                    fontWeight: 600,
                    textDecoration: "none",
                  }}
                >
                  <Github size={12} />
                  <span>Source Code</span>
                </a>
              </div>
            </div>
          ) : (
            <div
              style={{
                height: "100%",
                padding: "18px 24px",
                background: "#090c14",
                overflowY: "auto",
              }}
            >
              <form
                onSubmit={handleOmniboxSubmit}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  maxWidth: "480px",
                  padding: "7px 14px",
                  borderRadius: "9999px",
                  background: "#131726",
                  border: "1px solid rgba(0, 240, 255, 0.28)",
                  marginBottom: "14px",
                }}
              >
                <Search size={13} color="#00f0ff" />
                <input
                  type="text"
                  value={omnibox}
                  onChange={(e) => setOmnibox(e.target.value)}
                  placeholder="Search Aniket Pal's builds or enter a URL..."
                  style={{
                    flex: 1,
                    background: "transparent",
                    border: "none",
                    outline: "none",
                    color: "#f8fafc",
                    fontSize: "12px",
                  }}
                />
              </form>

              <p
                style={{
                  fontSize: "10.5px",
                  fontFamily: "monospace",
                  color: "#64748b",
                  marginBottom: "10px",
                }}
              >
                {currentPage.query
                  ? `Matching portfolio builds for "${currentPage.query}"`
                  : "Quick-launch any of Aniket Pal's 9 Featured Builds:"}
              </p>

              <div
                style={{ display: "flex", flexDirection: "column", gap: "8px" }}
              >
                {searchResults.map((res) => {
                  const idx = FEATURED_SHOWCASE_PROJECTS.findIndex(
                    (p) => p.id === res.id
                  );
                  return (
                    <button
                      key={res.id}
                      type="button"
                      onClick={() => onSelectProject(idx)}
                      style={{
                        textAlign: "left",
                        padding: "9px 12px",
                        borderRadius: "8px",
                        background: "rgba(255,255,255,0.03)",
                        border: "1px solid rgba(255,255,255,0.07)",
                        cursor: "pointer",
                        color: "#f8fafc",
                      }}
                    >
                      <div
                        style={{
                          fontSize: "10px",
                          fontFamily: "monospace",
                          color: "#00f0ff",
                          marginBottom: "2px",
                        }}
                      >
                        {res.deployUrl}
                      </div>
                      <div style={{ fontSize: "13px", fontWeight: 600 }}>
                        {res.title} — {res.category}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
