import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPause, faPlay } from "@fortawesome/free-solid-svg-icons";
import { SEO } from "@/components/SEO";
import { useSceneVideo } from "@/context/SceneVideoContext";
import {
    PERSON_DESCRIPTION,
    PERSON_JSON_LD,
    WEBSITE_JSON_LD,
} from "@/utils/structuredData";
import styles from "@/styles/HomeReel.module.scss";

const Home = () => {
    // The reel is muted and autoplays, except for visitors who prefer reduced
    // motion, who get a still frame. Either way it needs a way to play or
    // pause it (WCAG 2.2.2 for moving content longer than 5 seconds).
    const { isVideoPaused, setVideoPaused } = useSceneVideo();
    const isPaused = isVideoPaused(false);

    return (
        <>
            <SEO
                title="Brad Schmitz | Creative Technologist & Immersive Experience Designer"
                fullTitle
                description={PERSON_DESCRIPTION}
                path="/"
                jsonLd={[PERSON_JSON_LD, WEBSITE_JSON_LD]}
            />
            <h1 className="visually-hidden">
                Brad Schmitz, creative technologist and immersive experience
                designer
            </h1>
            <button
                type="button"
                className={styles.toggle}
                onClick={() => setVideoPaused(!isPaused)}
            >
                <span className={styles.icon} aria-hidden="true">
                    <FontAwesomeIcon
                        icon={isPaused ? faPlay : faPause}
                        fixedWidth
                    />
                </span>
                {isPaused ? "Play reel" : "Pause reel"}
            </button>
        </>
    );
};

export default Home;
