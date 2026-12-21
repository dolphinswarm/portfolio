import { Header } from "./Header";
import { SceneWithFallback } from "./3D/SceneWithFallback";
import { useGetRouterSceneProps } from "@/hooks/useGetRouterSceneProps";
import { useSceneVideo } from "@/context/SceneVideoContext";
import { useKonamiCode } from "@/hooks/useKonamiCode";
import styles from "@/styles/Layout.module.scss";
// next/font only injects its CSS from modules in the app bundle (not _document),
// so these classes are what actually load the fonts.
import { cabin, indieFlower } from "@/styles/fonts";

const Layout = ({ children }: { children: React.ReactNode }) => {
    useKonamiCode();
    const sceneProps = useGetRouterSceneProps();
    const { mediaOverride } = useSceneVideo();
    return (
        <div
            className={`${styles.shell} ${cabin.className} ${cabin.variable} ${indieFlower.variable}`}
        >
            {/* First tab stop: lets keyboard users jump past the header links. */}
            <a href="#main-content" className="skip-link">
                Skip to content
            </a>
            <Header />
            <main id="main-content" tabIndex={-1} className={styles.main}>
                {children}
                <SceneWithFallback
                    {...sceneProps}
                    media={mediaOverride ?? sceneProps.media}
                />
            </main>
        </div>
    );
};

export default Layout;
