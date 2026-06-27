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
									alt="Alvalens"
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
									alt="Alvalens"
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
									alt="Alvalens"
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
						Hanelore Deppner
					</h2>
					<div className="text-gray-600 text-justify title text-lg leading-relaxed">
						<p className="mb-4">
							I’m someone who absolutely loves the sweet spot where physical machines meet smart, modern software! Coming from a background in mechanical systems and hands-on industrial components, I’ve completely fallen in love with automation and AI-driven tools. I genuinely enjoy diving into my work every day, especially when it involves finding new ways to make engineering faster, more reliable, and just plain cooler!
						</p>
						<p className="mb-4">
							Over the past few years, I’ve had a blast building up a mix of practical and technical skills, often studying, brainstorming, and collaborating alongside a great group of friends. Here are a few things I’ve been proud to accomplish:
						</p>
						<ul className="list-disc pl-5 mb-4 space-y-2">
							<li><span className="font-semibold text-black">Geeked out on Research:</span> I poured my heart into 3 major research projects focused on electrical measurement and transducers. Each one was 20+ pages, and I was thrilled to see them all graded at the highest technical standard!</li>
							<li><span className="font-semibold text-black">Dove into AI:</span> I completed 120 hours of Applied AI training, having so much fun learning about AI-assisted coding, automation workflows, and data visualization.</li>
							<li><span className="font-semibold text-black">Got Hands-On:</span> I earned my Level 3 vocational qualifications in mechanical engineering, which gave me a fantastic, tangible understanding of real-world hardware and industrial processes.</li>
							<li><span className="font-semibold text-black">Learned to Code:</span> I’ve developed a solid foundation in C++, Python, and HTML, which has been incredibly rewarding.</li>
						</ul>
						<p>
							I am super passionate about roles where software brings real systems to life—whether that’s in industrial automation, systems engineering, or technical software development. My ultimate goal is to help teams optimize their processes, boost reliability, and perfectly bridge the gap between mechanical hardware and digital solutions. Work is always better when you&apos;re doing it with a great team, and I love making good friends in the workplace while we solve tough problems together.
						</p>
					</div>
					<Card />
				</motion.div>
			</div>
		</>
	);
}
