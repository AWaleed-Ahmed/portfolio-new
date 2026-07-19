import "./globals.css";
import { Poppins, Jost } from "next/font/google";
import Navbar from "@/components/Navbar";
import { config } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";
config.autoAddCss = false;
import { Analytics } from "@vercel/analytics/react";
import Chat from "@/components/Chat";
import ClientTopProgressBar from "@/components/ClientTopProgressBar";

const poppins = Poppins({
	subsets: ["latin"],
	weight: ["300", "400", "500", "600", "700"],
	style: ["normal", "italic"],
	display: "swap",
	variable: "--font-poppins",
});

const jost = Jost({
	subsets: ["latin"],
	weight: ["400", "500", "600", "700"],
	display: "swap",
	variable: "--font-jost",
});

export const metadata = {
	metadataBase: new URL("https://github.com/AWaleed-Ahmed"),
	title: "Waleed | Portfolio",

	description:
		"Abdullah Waleed Ahmed — Software Engineering student at NUST, GSoC contributor at BRL-CAD, building systems, web apps, and open-source tooling.",

	author: "Abdullah Waleed Ahmed",
	siteUrl: "https://github.com/AWaleed-Ahmed",
	applicationName: "Abdullah Waleed Ahmed",

	keywords: [
		"abdullah waleed ahmed",
		"waleed ahmed",
		"nust",
		"brl-cad",
		"gsoc",
		"software engineer pakistan",
		"waleed portfolio",
	],

	openGraph: {
		type: "website",
		url: "https://github.com/AWaleed-Ahmed",
		siteName: "Waleed | Portfolio",
		description:
			"Abdullah Waleed Ahmed — Software Engineering student at NUST and GSoC contributor.",
		images: [
			{
				url: "/og-image-square.png",
				alt: "Waleed Portfolio",
				width: 1200,
				height: 630,
			},
		],
	},
};

const jsonLd = {
	"@context": "https://schema.org",
	"@type": "Person",
	name: "Abdullah Waleed Ahmed",
	url: "https://github.com/AWaleed-Ahmed",
	jobTitle: "Software Engineering Student",
	worksFor: [
		{ "@type": "Organization", name: "BRL-CAD (Google Summer of Code)" },
	],
	alumniOf: {
		"@type": "CollegeOrUniversity",
		name: "National University of Sciences and Technology (NUST)",
	},
	sameAs: ["https://github.com/AWaleed-Ahmed"],
	email: "iwaleedahmed05@gmail.com",
	address: {
		"@type": "PostalAddress",
		addressLocality: "Islamabad",
		addressCountry: "Pakistan",
	},
};

export default function RootLayout({ children }) {
	return (
		<html lang="en" className={`${poppins.variable} ${jost.variable}`}>
			<body>
				<script
					type="application/ld+json"
					dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
				/>
				<ClientTopProgressBar />
				<Navbar />
				{children}
				<Chat />
				<Analytics />
			</body>
		</html>
	);
}
