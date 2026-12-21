import Layout from "@/components/Layout";
import "@/styles/globals.scss";
import { SceneVideoProvider } from "@/context/SceneVideoContext";
import { AudioSpectrumProvider } from "@/context/AudioSpectrumContext";

import { config } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";

import Head from "next/head";
import { Analytics } from "@vercel/analytics/next";
import type { AppProps } from "next/app";

config.autoAddCss = false;

const App = ({ Component, pageProps }: AppProps) => {
    return (
        <SceneVideoProvider>
            <Head>
                <meta
                    name="viewport"
                    content="width=device-width, initial-scale=1, viewport-fit=cover"
                />
            </Head>
            <AudioSpectrumProvider>
                <Layout>
                    <Component {...pageProps} />
                </Layout>
            </AudioSpectrumProvider>
            {/* Cookieless page views; does nothing until Analytics is enabled in Vercel. */}
            <Analytics />
        </SceneVideoProvider>
    );
};

export default App;
