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
	metadataBase: new URL("https://www.hannelore.my.id"),
	title: "Hannelore | Portofolio",

	description:
		"Hannelore Deppner, Product-Minded Software Engineer specializing in Next.js, Spring Boot, and AI Solutions.",

	author: "Hannelore Deppner",
	siteUrl: "https://www.hannelore.my.id",
	applicationName: "Hannelore Deppner",

	keywords: [
		"hannelore deppner",
		"hannelore",
		"hanne",
		"hannelore portofolio",
	],

	openGraph: {
		type: "website",
		url: "https://www.hannelore.my.id",
		siteName: "Hannelore | Portofolio",
		description: "My name is Hannelore, This is my portofolio website.",
		images: [
			{
				url: "/og-image-rev.png",
				alt: "Hannelore Portofolio",
				width: 1200,
				height: 630,
			},
		],
	},
};

const jsonLd = {
	"@context": "https://schema.org",
	"@type": "Person",
	name: "Hannelore Deppner",
	url: "https://www.hannelore.my.id",
	jobTitle: "Full Stack Software Engineer",
	worksFor: [
		{ "@type": "Organization", name: "MGG Software" },
		{ "@type": "Organization", name: "Intervyou" },
	],
	alumniOf: {
		"@type": "CollegeOrUniversity",
		name: "Universitas Negeri Malang",
	},
	sameAs: [
		"https://github.com/Deppner-Hanelore",
		"https://www.linkedin.com/in/hanelore-deppner-5032723b2",
	],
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
