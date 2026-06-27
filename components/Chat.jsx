"use client";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCommentDots, faTimes, faPaperPlane, faRobot } from "@fortawesome/free-solid-svg-icons";

export default function Chat() {
	const [isOpen, setIsOpen] = useState(false);
	const [messages, setMessages] = useState([
		{ sender: "bot", text: "Hi there! I'm Hanelore's digital assistant. What would you like to know about her?" }
	]);
	const [inputValue, setInputValue] = useState("");
	const messagesEndRef = useRef(null);

	const scrollToBottom = () => {
		messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
	};

	useEffect(() => {
		scrollToBottom();
	}, [messages, isOpen]);

	const predefinedQA = {
		"who are you": "I represent Hanelore Deppner, a first-year Computer Science student at Babes-Bolyai University with a perfect 4.00 CGPA! She specializes in Industrial Informatics and Mechanical Engineering.",
		"skills": "Hanelore has a strong foundation in C++, Python, HTML, Industrial Automation, Mechanical Engineering (Level 3), and AI-driven workflows.",
		"contact": "You can reach Hanelore at deppner.hannelore@gmail.com, or check out her LinkedIn and GitHub profiles linked on this site.",
		"experience": "Hanelore is currently a full-time student and the Founder of StrataLayer SRL. She recently won a Gold Medal in the County Olympics for Religious Studies!",
        "projects": "Hanelore has worked on StrataLayer (a telemetry optimization gateway) and a YouTube Music MP3 Downloader extension, among others. Check out the Projects page for more!",
		"default": "I'm just a simple frontend bot, so I might not understand everything! Try asking about 'skills', 'experience', 'projects', or 'contact'."
	};

	const handleSend = (text) => {
		if (!text.trim()) return;

		// Add user message
		setMessages((prev) => [...prev, { sender: "user", text }]);
		setInputValue("");

		// Simple keyword matching
		const lowerText = text.toLowerCase();
		let botResponse = predefinedQA.default;

		if (lowerText.includes("who") || lowerText.includes("about")) {
			botResponse = predefinedQA["who are you"];
		} else if (lowerText.includes("skill") || lowerText.includes("tech") || lowerText.includes("stack")) {
			botResponse = predefinedQA.skills;
		} else if (lowerText.includes("contact") || lowerText.includes("email") || lowerText.includes("hire") || lowerText.includes("reach")) {
			botResponse = predefinedQA.contact;
		} else if (lowerText.includes("experience") || lowerText.includes("work") || lowerText.includes("job")) {
			botResponse = predefinedQA.experience;
		} else if (lowerText.includes("project") || lowerText.includes("portfolio")) {
            botResponse = predefinedQA.projects;
        }

		// Simulate small delay
		setTimeout(() => {
			setMessages((prev) => [...prev, { sender: "bot", text: botResponse }]);
		}, 600);
	};

	return (
		<div className="fixed bottom-6 right-6 z-[999] flex flex-col items-end">
			<AnimatePresence>
				{isOpen && (
					<motion.div
						initial={{ opacity: 0, y: 20, scale: 0.9 }}
						animate={{ opacity: 1, y: 0, scale: 1 }}
						exit={{ opacity: 0, y: 20, scale: 0.9 }}
						transition={{ duration: 0.2 }}
						className="bg-white/80 backdrop-blur-md border border-gray-200 shadow-2xl rounded-2xl w-[90vw] sm:w-96 mb-4 flex flex-col overflow-hidden"
						style={{ height: "450px" }}
					>
						{/* Header */}
						<div className="bg-black text-white p-4 flex justify-between items-center">
							<div className="flex items-center gap-3">
								<FontAwesomeIcon icon={faRobot} className="text-xl" />
								<h3 className="font-semibold tracking-wide">Hanelore&apos;s Assistant</h3>
							</div>
							<button onClick={() => setIsOpen(false)} className="hover:text-gray-300 transition-colors">
								<FontAwesomeIcon icon={faTimes} className="text-xl" />
							</button>
						</div>

						{/* Messages Area */}
						<div className="flex-1 p-4 overflow-y-auto flex flex-col gap-3">
							{messages.map((msg, idx) => (
								<div
									key={idx}
									className={`max-w-[85%] p-3 rounded-2xl text-sm leading-relaxed ${
										msg.sender === "user"
											? "bg-black text-white self-end rounded-tr-sm"
											: "bg-gray-100 text-gray-800 self-start border border-gray-200 rounded-tl-sm shadow-sm"
									}`}
								>
									{msg.text}
								</div>
							))}
							<div ref={messagesEndRef} />
						</div>

						{/* Quick Prompts (optional) */}
						{messages.length === 1 && (
							<div className="px-4 pb-2 flex flex-wrap gap-2">
								{["Skills", "Experience", "Contact"].map((prompt) => (
									<button
										key={prompt}
										onClick={() => handleSend(prompt)}
										className="bg-gray-100 hover:bg-gray-200 border border-gray-300 text-gray-700 text-xs px-3 py-1.5 rounded-full transition-colors shadow-sm"
									>
										{prompt}
									</button>
								))}
							</div>
						)}

						{/* Input Area */}
						<div className="p-3 border-t border-gray-200 bg-white/90 flex items-center gap-2">
							<input
								type="text"
								value={inputValue}
								onChange={(e) => setInputValue(e.target.value)}
								onKeyDown={(e) => e.key === "Enter" && handleSend(inputValue)}
								placeholder="Ask me something..."
								className="flex-1 bg-gray-100 border-none rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black/20"
							/>
							<button
								onClick={() => handleSend(inputValue)}
								className="bg-black text-white w-9 h-9 rounded-full flex items-center justify-center hover:bg-gray-800 transition-colors"
							>
								<FontAwesomeIcon icon={faPaperPlane} className="text-sm" />
							</button>
						</div>
					</motion.div>
				)}
			</AnimatePresence>

			{/* Floating Button */}
			<motion.button
				whileHover={{ scale: 1.05 }}
				whileTap={{ scale: 0.95 }}
				onClick={() => setIsOpen(!isOpen)}
				className={`w-14 h-14 rounded-full shadow-2xl flex items-center justify-center text-white transition-colors z-50 ${
					isOpen ? "bg-red-500 hover:bg-red-600" : "bg-black hover:bg-gray-800"
				}`}
			>
				<FontAwesomeIcon icon={isOpen ? faTimes : faCommentDots} className="text-2xl" />
			</motion.button>
		</div>
	);
}
