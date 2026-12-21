import Link from "next/link";
import { SEO } from "@/components/SEO";
import { SECTIONS, SECTION_ORDER } from "@/data/sections";
import styles from "@/styles/NotFound.module.scss";

// The scene has no route props for /404, so the TV behind this shows no signal.
const NotFound = () => {
    return (
        <>
            <SEO
                title="Page not found"
                description="This page doesn't exist on Brad Schmitz's portfolio."
                path="/404"
                noindex
            />
            <section className={styles.card}>
                <h1 className={styles.title}>No signal</h1>
                <p className={styles.text}>
                    This page doesn&apos;t exist, or it moved. Try one of these
                    instead:
                </p>
                <ul className={styles.links}>
                    <li>
                        <Link href="/">Home</Link>
                    </li>
                    {SECTION_ORDER.map((id) => (
                        <li key={id}>
                            <Link href={SECTIONS[id].path}>
                                {SECTIONS[id].label}
                            </Link>
                        </li>
                    ))}
                    <li>
                        <Link href="/about">About &amp; contact</Link>
                    </li>
                </ul>
            </section>
        </>
    );
};

export default NotFound;
