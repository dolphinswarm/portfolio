import React from "react";
import Link from "next/link";
import {
    faBook,
    faClapperboard,
    faFilm,
} from "@fortawesome/free-solid-svg-icons";
import type { ShowcaseItem } from "@/components/Showcase/Showcase";

// The pieces of the Poet's Shack installation. Each entry's body opens with
// the shared intro and links to the others.
const POETS_SHACK_PIECES = [
    {
        slug: "shack-video",
        href: "/installations/shack-video",
        label: "Shack Video",
    },
    {
        slug: "poem-visualizer",
        href: "/installations/poem-visualizer",
        label: "Poem Visualizer",
    },
    {
        slug: "upham-arch-interactive-projection",
        href: "/installations/upham-arch-interactive-projection",
        label: "Upham Arch projection",
    },
    {
        slug: "poets-shack-web-app",
        href: "/apps/poets-shack-web-app",
        label: "web app",
    },
];

const poetsShackIntro = (currentSlug: string) => {
    const others = POETS_SHACK_PIECES.filter((p) => p.slug !== currentSlug);
    return (
        <p>
            The <em>Gathering at the Poet's Shack</em> was an immersive
            interactive installation held at Miami University's campus in Bishop
            Woods on November 16th, 2020. The installation was a capstone
            project for the Interactive Media Studies program, and was created
            by a team of students in collaboration with faculty and other
            departments. Its other pieces were the{" "}
            {others.map((p, i) => (
                <React.Fragment key={p.slug}>
                    {i > 0
                        ? i === others.length - 1
                            ? ", and the "
                            : ", the "
                        : null}
                    <Link href={p.href}>{p.label}</Link>
                </React.Fragment>
            ))}
            .
        </p>
    );
};

export const INSTALLATION_ITEMS: ShowcaseItem[] = [
    {
        slug: "futerra",
        title: "FuTerra | I Was The Earth",
        subtitle: "Installation at BLINK 2024 by &FRIENDS Studio",
        year: "2024",
        description:
            "An immersive projection installation at BLINK 2024 in Cincinnati with &FRIENDS Studio, where I was music director and technical artist.",
        tags: [
            "Unreal Engine",
            "Installation",
            "Projection Mapping",
            "Generative Music",
        ],
        links: [
            {
                label: "More Info",
                href: "https://web.archive.org/web/20241015130333/https://www.blinkcincinnati.com/experience/art-and-artists/projections/futerra-i-was-the-earth",
                icon: faBook,
                openInNewWindow: true,
            },
            {
                label: "View Full Video",
                href: "https://drive.google.com/file/d/1qEKORAOorDiQXzrEezOVH6YbbtHf3Fug/view?usp=sharing",
                icon: faFilm,
                openInNewWindow: true,
            },
        ],
        screenSource: {
            kind: "video",
            src: "/branding/videos/visuals/futerra-abridged.mp4",
        },
        thumbnailSource: {
            kind: "image",
            src: "/branding/img/thumbs/futerra-2.webp",
        },
        body: (
            <>
                <p>
                    <em>FuTerra | I Was The Earth</em> is an immersive
                    projection experience that was presented at BLINK 2024 in
                    Cincinnati, Ohio. It explores themes of community, urbanity,
                    nature, humanity, and technology. It offers a glimpse of a
                    future city where these themes harmoniously intertwine,
                    representing the city's strength. Rooted in a vision
                    informed by the past and present, the duality and contrast
                    of synthetic and organic have been retired. People are
                    together as active participants in nature, not champions of
                    its improvement.
                </p>
                <p>
                    This installation was made as part of a collaborative effort
                    by the members of{" "}
                    <a href="https://www.and-friends.studio/">
                        &FRIENDS Studio
                    </a>
                    . My role in this project was music director and technical
                    artist, where I created a generative music system to
                    "infinitely" play with the installation (more details can be
                    found on the <Link href="/music/futerra">music page</Link>
                    ). I also helped with projection mapping, media server
                    programming, Unreal Engine scene development, and overall
                    technical direction.
                </p>
            </>
        ),
    },
    {
        slug: "within",
        title: "With/in: The Dance Between Being & Becoming",
        subtitle: "Art for Denver clock tower by &FRIENDS Studio",
        year: "2026",
        description:
            "A projection piece on Denver's Daniels & Fisher clock tower for Night Lights Denver, made with &FRIENDS Studio. I produced it and composed the music.",
        tags: ["Installation", "Projection Mapping"],
        links: [
            {
                label: "More Info",
                href: "https://www.denvertheatredistrict.com/artists/andfriends-studio",
                icon: faBook,
                openInNewWindow: true,
            },
            {
                label: "View Full Video (with audio)",
                href: "https://drive.google.com/file/d/1yWzi8W_Gs7cdlVEwMpO76rq7bTmmYCcs/view?usp=sharing",
                icon: faFilm,
                openInNewWindow: true,
            },
        ],
        screenSource: {
            kind: "video",
            src: "/branding/videos/visuals/denver-night-lights.mp4",
        },
        thumbnailSource: {
            kind: "image",
            src: "/branding/img/thumbs/denver-night-lights.webp",
        },
        body: (
            <>
                <p>
                    <em>With/in: The Dance Between Being & Becoming</em> is a
                    projection art piece that was part of the April 2026
                    installment of Downtown Denver's clock tower projection
                    series called{" "}
                    <a
                        href="https://www.denvertheatredistrict.com/night-lights-denver"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Night Lights Denver
                    </a>
                    . The piece was projected onto the iconic Daniels & Fisher
                    Tower, a historic landmark in the heart of Denver. The piece
                    displayed various imaginative scenes, each of which conveyed
                    themes of community, discovery, and connection with self,
                    others, nature, and more.
                </p>
                <p>
                    This artwork was made as part of a collaborative effort by
                    the members of{" "}
                    <a href="https://www.and-friends.studio/">
                        &FRIENDS Studio
                    </a>
                    . For this project, I served as producer, handling
                    client/team communication and logistics to ensure smooth
                    progress and delivery. I also composed a short musical piece
                    to accompany the visuals.
                </p>
            </>
        ),
    },
    {
        slug: "shack-video",
        title: "Shack Video",
        subtitle:
            "Gathering at the Poet's Shack Installation @ Miami University",
        year: "2020",
        description:
            "The centerpiece of the 2020 Gathering at the Poet's Shack: narrated poems projected onto a 10-foot-tall rustic shack, with a soundtrack I composed.",
        tags: ["TouchDesigner", "Projection Mapping"],
        links: [
            {
                label: "Read More",
                href: "https://web.archive.org/web/20240414054626/https://miamioh.edu/cca/news/2020/12/poet-shack-2020.html",
                icon: faBook,
                openInNewWindow: true,
            },
            {
                label: "View Full Video",
                href: "https://www.youtube.com/watch?v=N0Ppc25ImIY",
                icon: faFilm,
                openInNewWindow: true,
            },
        ],
        screenSource: {
            primary: {
                kind: "video",
                src: "/branding/videos/visuals/poet-shack-2.mp4",
                label: "Shack Video",
                icon: faFilm,
            },
            secondary: {
                kind: "video",
                src: "/branding/videos/visuals/poet-shack-1.mp4",
                label: "Installation",
                icon: faClapperboard,
            },
        },
        thumbnailSource: {
            kind: "image",
            src: "/branding/img/thumbs/gathering-at-the-poets-shack-overview.webp",
        },
        body: (
            <>
                {poetsShackIntro("shack-video")}
                <p>
                    The centerpiece was the <em>Shack Video</em>, which was
                    projected onto a 10-foot high screen in the shape of a
                    rustic shack. The video featured a series of narrated poems,
                    accompanied by visuals created by IMS students and a
                    soundtrack composed by me.
                </p>
            </>
        ),
    },
    {
        slug: "poem-visualizer",
        title: "Poem Visualizer",
        subtitle:
            "Gathering at the Poet's Shack Installation @ Miami University",
        year: "2020",
        description:
            "A TouchDesigner projection that turned poems visitors typed in at the Poet's Shack into live visuals, using AI to read the mood of each one.",
        tags: ["TouchDesigner", "Projection Mapping", "ExpressJS", "AWS"],
        links: [
            {
                label: "Read More",
                href: "https://web.archive.org/web/20240414054626/https://miamioh.edu/cca/news/2020/12/poet-shack-2020.html",
                icon: faBook,
                openInNewWindow: true,
            },
        ],
        screenSource: {
            primary: {
                kind: "video",
                src: "/branding/videos/visuals/poem-visualizer.mp4",
            },
        },
        thumbnailSource: {
            kind: "image",
            src: "/branding/img/thumbs/poem-visualizer.webp",
        },
        body: (
            <>
                {poetsShackIntro("poem-visualizer")}
                <p>
                    The <em>Poem Visualizer</em> was an accompanying projection
                    piece that displayed live poetry entered into the Poet's
                    Shack web app by visitors. The visualizer responded to the
                    text input with visuals that complemented the themes and
                    emotions of the poems being shared, using AI to infer the
                    mood and tone of the text. The visualizer also filtered out
                    inappropriate content to maintain a respectful and inclusive
                    environment for all participants.
                </p>
            </>
        ),
    },
    {
        slug: "upham-arch-interactive-projection",
        title: "Upham Arch Interactive Projection",
        subtitle:
            "Gathering at the Poet's Shack Installation @ Miami University",
        year: "2020",
        description:
            "I turned Miami University's historic Upham Arch into a starfield that followed people's shapes as they walked by, using a Kinect Azure.",
        tags: ["TouchDesigner", "Projection Mapping", "Kinect Azure"],
        links: [
            {
                label: "Read More",
                href: "https://web.archive.org/web/20240414054626/https://miamioh.edu/cca/news/2020/12/poet-shack-2020.html",
                icon: faBook,
                openInNewWindow: true,
            },
        ],
        screenSource: {
            primary: {
                kind: "video",
                src: "/branding/videos/visuals/upham-arch.mp4",
            },
        },
        thumbnailSource: {
            kind: "image",
            src: "/branding/img/thumbs/upham-arch.webp",
        },
        body: (
            <>
                {poetsShackIntro("upham-arch-interactive-projection")}
                <p>
                    The <em>Upham Arch Interactive Projection</em> was an
                    accompanying projection piece, which transformed the
                    historic Upham Arch on Miami University's campus into a
                    starfield that responded to the movement of visitors. Using
                    a Kinect Azure, the projection was able to detect the
                    presence and motion of people near the arch, and adjusted
                    the starfield accordingly to follow their shape and
                    movement.
                </p>
            </>
        ),
    },
    {
        slug: "trojan-horse-projection-music-video",
        title: "Trojan Horse - Projection Music Video",
        subtitle: "Final Project for IMS 431 @ Miami University",
        year: "2020",
        description:
            "A projection-mapped music video for Sebastian Paul's TROJAN HORSE, projected onto the back of Kumler Chapel at Miami University. Made in TouchDesigner.",
        tags: ["TouchDesigner", "Projection Mapping"],
        links: [
            {
                label: "View Full Video",
                href: "https://drive.google.com/file/d/1OAdW4G2iH4rpxxWUaIxJ7Km5nylGFI3G/view?usp=sharing",
                icon: faFilm,
                openInNewWindow: true,
            },
        ],
        screenSource: {
            primary: {
                kind: "video",
                src: "/branding/videos/visuals/trojan-horse-abridged.mp4",
            },
        },
        thumbnailSource: {
            kind: "image",
            src: "/branding/img/thumbs/trojan-horse.webp",
        },
        body: (
            <>
                <p>
                    <em>Trojan Horse - Projection Music Video</em> was a
                    projection installation and music video created for the
                    final project in IMS 431 at Miami University. The piece
                    accompanies the song <em>TROJAN HORSE</em> by Sebastian
                    Paul, and was projected onto the back of Kumler Chapel on
                    Miami University's campus.
                </p>
            </>
        ),
    },
    {
        slug: "fort-knox-touchdesigner-music-video",
        title: "Fort Knox - TouchDesigner Music Video",
        subtitle: "Project for IMS 431 @ Miami University",
        year: "2020",
        description:
            "A lyric video for GoldFish's electro-swing song Fort Knox, built entirely in TouchDesigner by flying a camera around a 3D scene full of neon text.",
        tags: ["TouchDesigner"],
        links: [
            {
                label: "View Full Video",
                href: "https://drive.google.com/file/d/1QHdOYWTqy4DotJDw42TCKuyEeZ0nJDoS/view?usp=sharing",
                icon: faFilm,
                openInNewWindow: true,
            },
        ],
        screenSource: {
            primary: {
                kind: "video",
                src: "/branding/videos/visuals/fort-knox.mp4",
                audio: { toggleable: true, defaultEnabled: false, volume: 1 },
            },
        },
        thumbnailSource: {
            kind: "image",
            src: "/branding/img/thumbs/fort-knox.webp",
        },
        body: (
            <>
                <p>
                    <em>Fort Knox - TouchDesigner Music Video</em> is a
                    TouchDesigner project and lyric video made by me as part of
                    IMS 431 at Miami University. The entire project is set up
                    within TouchDesigner, using various camera positions within
                    a 3D scene to move around a scene with neon-esque text and
                    images. <em>Fort Knox</em> is a song by the South African
                    electro-swing group called GoldFish.
                </p>
            </>
        ),
    },
    {
        slug: "letters-from-the-ocean",
        title: "Letters from the Ocean",
        subtitle: "Projection for a Production @ Miami University",
        year: "2020",
        description:
            "Water projections for a scene in Miami University Theatre's Mother Earth's Gallery of Broken Things, moving alongside dancers, music, and spoken word.",
        tags: ["TouchDesigner", "Projection Mapping"],
        links: [
            {
                label: "Read More",
                href: "https://sites.miamioh.edu/mother-earths-gallery-of-broken-things/letter-from-the-ocean/",
                icon: faBook,
                openInNewWindow: true,
            },
        ],
        screenSource: {
            primary: {
                kind: "video",
                src: "/branding/videos/visuals/letters-from-the-ocean.mp4",
            },
        },
        thumbnailSource: {
            kind: "image",
            src: "/branding/img/thumbs/letters-from-the-ocean.webp",
        },
        body: (
            <>
                <p>
                    <em>Letters from the Ocean</em> was a projection piece
                    created for the Miami University Theatre Department's
                    production called{" "}
                    <em>Mother Earth's Gallery of Broken Things</em>.{" "}
                    <em>Letters from the Ocean</em> was one scene in the
                    production, which featured projections of water that
                    accompanies dancers, music, and spoken word to create an
                    immersive experience for the audience.
                </p>
            </>
        ),
    },
];
