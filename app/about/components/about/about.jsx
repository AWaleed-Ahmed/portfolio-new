import Image from "next/image";
import Card from "./spotify/card";
import { motion } from "framer-motion";
import Me1 from "@/public/whoami/image.png";
import Me2 from "@/public/whoami/image copy.png";
import Me3 from "@/public/whoami/image copy 2.png";
import Hr from "@/components/Hr";

function Title() {
	return (
		<div className="mt-10 flex flex-col justify-start items-center w-full pl-10 md:pl-32">
			<div className="flex justify-center items-center flex-col my-5 self-start ">
				<Hr variant="long"></Hr>
				<h1 className="text-3xl font-bold mt-3">Who Am I?</h1>
			</div>
		</div>
	);
}

export default function About() {
	return (
		<>
			<Title />
			<div className="relative mx-auto container gap-4 px-10 grid grid-cols-1 md:grid-cols-2 mb-10">
				<div className="flex justify-center items-start flex-col mb-5 ">
					<div className="images relative w-full  aspect-square">
						<div className="absolute top-28 left-10 w-[50%]  aspect-square grayscale hover:grayscale-0 transition-all ease duration-300">
							<motion.div
								initial={{ opacity: 0, scale: 0.5, x: 100 }}
								whileInView={{
									opacity: 1,
									scale: 1,
									x: 0,
								}}
								className="relative w-full h-full">
								<Image
									src={Me1}
									alt="Abdullah Waleed Ahmed"
									fill
									sizes="(max-width: 768px) 80vw, 40vw"
									className="object-cover"
									placeholder="blur"
								/>
							</motion.div>
						</div>
						<div className="absolute top-16 right-28 w-[30%]  aspect-square grayscale hover:grayscale-0 transition-all ease duration-300">
							<motion.div
								initial={{
									opacity: 0,
									scale: 0.5,
									x: -100,
								}}
								whileInView={{
									opacity: 1,
									scale: 1,
									x: 0,
								}}
								transition={{ delay: 0.3 }}
								className="relative w-full h-full">
								<Image
									src={Me2}
									alt="Abdullah Waleed Ahmed"
									fill
									sizes="(max-width: 768px) 60vw, 25vw"
									className="object-cover"
									placeholder="blur"
								/>
							</motion.div>
						</div>
						<div className="absolute bottom-16 right-20 w-[40%]  aspect-square grayscale hover:grayscale-0 transition-all ease duration-300">
							<motion.div
								initial={{
									opacity: 0,
									scale: 0.5,
									x: -100,
								}}
								whileInView={{
									opacity: 1,
									scale: 1,
									x: 0,
								}}
								transition={{
									delay: 0.5,
								}}
								className="relative w-full h-full">
								<Image
									src={Me3}
									alt="Abdullah Waleed Ahmed"
									fill
									sizes="(max-width: 768px) 80vw, 35vw"
									className="object-cover"
									placeholder="blur"
								/>
							</motion.div>
						</div>
					</div>
				</div>
				<motion.div
					className="flex justify-center items-start flex-col mb-5 md:px-10"
					initial={{
						opacity: 0,
						x: 200,
					}}
					whileInView={{
						opacity: 1,
						x: 0,
					}}
					transition={{
						delay: 0.5,

						type: "spring",
					}}>
					<h2 className="text-2xl font-bold tracking-wider mb-3">
						Abdullah Waleed Ahmed
					</h2>
					<div className="text-gray-600 text-justify title text-lg leading-relaxed">
						<p className="mb-4">
							I&apos;m a Software Engineering student at NUST who loves working at the
							boundary between systems software and modern product engineering.
							Whether it&apos;s exposing a C++ solid modeling engine to Python, or
							shipping real-time web apps with Next.js and AWS, I care about clean
							abstractions that actually hold up in production.
						</p>
						<p className="mb-4">
							A few things I&apos;m proud of so far:
						</p>
						<ul className="list-disc pl-5 mb-4 space-y-2">
							<li><span className="font-semibold text-black">GSoC at BRL-CAD:</span> Architecting a 3-layer Python binding infrastructure with a custom C Bridge — bringing BRL-CAD&apos;s solid modeling engine to Python developers for the first time.</li>
							<li><span className="font-semibold text-black">Open Source:</span> Merged upstream PRs on BRL-CAD/MOOSE designing the core C ABI layer for cross-language bindings.</li>
							<li><span className="font-semibold text-black">Hackathons:</span> Led EveManagement as Technical Lead to 1st place at DevCon &apos;26, integrating speech and AI hand-gesture recognition.</li>
							<li><span className="font-semibold text-black">Full-Stack Shipping:</span> Built Pitchside Pulse (live World Cup companion), kobiOS (mini OS kernel simulator), and a crime analysis system using real High Court data from Pakistan.</li>
						</ul>
						<p>
							I&apos;m based in Islamabad and always open to interesting systems,
							open-source, and product engineering work. If you&apos;re building
							something ambitious, let&apos;s talk.
						</p>
					</div>
					<Card />
				</motion.div>
			</div>
		</>
	);
}
