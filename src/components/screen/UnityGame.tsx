"use client";

import { useEffect, useRef, useState } from "react";
import { unityBuild } from "@/lib/unity/config";
import { attachMoveDirection } from "@/lib/unity/input";
import type { UnityInstance } from "@/lib/unity/types";
import styles from "./UnityGame.module.css";

type UnityGameProps = {
  onScoreSaved?: () => void;
};

export function UnityGame({ onScoreSaved }: UnityGameProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const unityRef = useRef<UnityInstance | null>(null);
  const onScoreSavedRef = useRef(onScoreSaved);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    onScoreSavedRef.current = onScoreSaved;
  }, [onScoreSaved]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let cancelled = false;
    let detachMove = () => {};

    window.onUnityGameOver = async (score: number) => {
      const response = await fetch("/api/scores", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ score }),
      });
      if (response.ok) onScoreSavedRef.current?.();
    };

    const script = document.createElement("script");
    script.src = unityBuild.loaderUrl;
    script.async = true;

    script.onload = () => {
      if (cancelled || !window.createUnityInstance) return;

      window
        .createUnityInstance(canvas, {
          dataUrl: unityBuild.dataUrl,
          frameworkUrl: unityBuild.frameworkUrl,
          codeUrl: unityBuild.codeUrl,
          streamingAssetsUrl: unityBuild.streamingAssetsUrl,
          companyName: unityBuild.companyName,
          productName: unityBuild.productName,
          productVersion: unityBuild.productVersion,
          matchWebGLToCanvasSize: true,
        })
        .then((instance) => {
          if (cancelled) {
            void instance.Quit();
            return;
          }
          unityRef.current = instance;
          detachMove = attachMoveDirection((direction) => {
            instance.SendMessage("Player", "SetMoveDirection", direction);
          });
          canvas.focus({ preventScroll: true });
        })
        .catch(() => {
          if (!cancelled) setFailed(true);
        });
    };

    script.onerror = () => {
      if (!cancelled) setFailed(true);
    };

    document.body.appendChild(script);

    return () => {
      cancelled = true;
      delete window.onUnityGameOver;
      const instance = unityRef.current;
      unityRef.current = null;
      if (instance) {
        try {
          instance.SendMessage("Player", "SetMoveDirection", 0);
        } catch {
          // The player is already gone with the instance.
        }
      }
      detachMove();
      if (instance) void instance.Quit();
      script.remove();
    };
  }, []);

  return (
    <div className={styles.root}>
      <canvas
        ref={canvasRef}
        id="unity-canvas"
        className={styles.canvas}
        aria-label={unityBuild.productName}
        tabIndex={0}
      />
      {failed ? <p className={styles.error}>The game failed to load.</p> : null}
    </div>
  );
}
