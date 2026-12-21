import React from "react";
import { Base3DScene } from "./Base";
import { useSceneVideo } from "@/context/SceneVideoContext";
import { useVideoPlayback } from "@/hooks/useVideoPlayback";
import type { SceneProps } from "@/utils/types";
import styles from "@/styles/SceneFallback.module.scss";

let webGLSupport: boolean | null = null;

/**
 * Whether this browser can run the scene: three.js needs WebGL 2. Also false
 * when the browser would only run it in software, which is too slow for this
 * scene to be worth it. Checked once per visit.
 */
const detectWebGL = () => {
    if (webGLSupport !== null) return webGLSupport;
    try {
        const gl = document
            .createElement("canvas")
            .getContext("webgl2", { failIfMajorPerformanceCaveat: true });
        webGLSupport = gl !== null;
        gl?.getExtension("WEBGL_lose_context")?.loseContext();
    } catch {
        webGLSupport = false;
    }
    return webGLSupport;
};

const noopSubscribe = () => () => {};

// The server can't check, so it renders the scene and the client switches
// to the fallback after hydrating if it has to.
const useCanUseWebGL = () =>
    React.useSyncExternalStore(noopSubscribe, detectWebGL, () => true);

/** Swaps in the fallback if anything in the 3D scene throws. */
class SceneErrorBoundary extends React.Component<
    { fallback: React.ReactNode; children: React.ReactNode },
    { failed: boolean }
> {
    state = { failed: false };

    static getDerivedStateFromError() {
        return { failed: true };
    }

    componentDidCatch(error: unknown) {
        console.error("3D scene failed; showing the fallback instead.", error);
    }

    render() {
        return this.state.failed ? this.props.fallback : this.props.children;
    }
}

/**
 * Without the 3D scene: whatever the TV would show (the homepage reel or the
 * selected project's video or image) plays in a plain player behind the
 * page, over a still of the scene. It follows the same Play/Pause and audio
 * choices as the TV, so the Showcase controls keep working.
 */
const SceneFallback = ({ media }: Pick<SceneProps, "media">) => {
    const [video, setVideo] = React.useState<HTMLVideoElement | null>(null);
    const { isVideoPaused } = useSceneVideo();

    const source = media?.source?.trim() ?? "";
    const isVideo = media?.sourceType === "video" && source.length > 0;
    const isImage = media?.sourceType === "image" && source.length > 0;
    const audioEnabled = isVideo && media?.audio?.enabled === true;
    const volume = media?.audio?.volume ?? 1;

    useVideoPlayback(isVideo ? video : null, isVideoPaused(audioEnabled));

    React.useEffect(() => {
        if (video) video.volume = Math.min(1, Math.max(0, volume));
    }, [video, volume]);

    return (
        <div className={styles.fallback} aria-hidden="true">
            {isVideo ? (
                <video
                    key={source}
                    ref={setVideo}
                    className={styles.media}
                    src={source}
                    muted={!audioEnabled}
                    loop
                    playsInline
                    preload="auto"
                />
            ) : null}
            {isImage ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img className={styles.media} src={source} alt="" />
            ) : null}
        </div>
    );
};

/** The 3D scene, or a plain fallback where WebGL is missing or the scene crashes. */
export const SceneWithFallback = (props: SceneProps) => {
    const canUseWebGL = useCanUseWebGL();
    const fallback = <SceneFallback media={props.media} />;

    if (!props.shouldRender) return null;
    if (!canUseWebGL) return fallback;
    return (
        <SceneErrorBoundary fallback={fallback}>
            <Base3DScene {...props} />
        </SceneErrorBoundary>
    );
};
