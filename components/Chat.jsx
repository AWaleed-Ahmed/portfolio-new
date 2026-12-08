"use client";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCommentDots, faTimes, faPaperPlane, faRobot } from "@fortawesome/free-solid-svg-icons";

export default function Chat() {
	const [isOpen, setIsOpen] = useState(false);
	const [messages, setMessages] = useState([
		{ sender: "bot", text: "Hi there! I'm Waleed's digital assistant. What would you like to know about him?" }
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
		"who are you": "I represent Abdullah Waleed Ahmed, a Software Engineering student at NUST (CGPA 3.55) in Islamabad. He completed Google Summer of Code 2026 with BRL-CAD and builds AI products and open-source tools.",
		"skills": "Waleed works with C++, Python, JavaScript, C, Java, C#, Dart, and SQL. Frameworks include React, Next.js, Node.js, Express, Angular, Flutter, and TailwindCSS. He also specializes in ABI/C-Bridge translation and systems architecture.",
		"contact": "You can reach Waleed at iwaleedahmed05@gmail.com or github.com/AWaleed-Ahmed. He's based in Islamabad, Pakistan.",
		"experience": "Waleed built Python bindings for BRL-CAD during Google Summer of Code 2026, with 13 merged pull requests. He also interned at Arcana Info, where he migrated 100+ pages to React.",
		"projects": "Check out Symbiance (watch party app), Raqam (AI bookkeeping), Raphael (AI agent for Kubernetes), Pitchside Pulse (World Cup companion app), kobiOS (mini OS kernel simulator), EveManagement (DevCon '26 winner), Crime Analysis & Prediction, and his BRL-CAD/MOOSE open-source work!",
		"default": "I'm just a simple frontend bot, so I might not understand everything! Try asking about 'skills', 'experience', 'projects', or 'contact'."
	};

	const handleSend = (text) => {
		if (!text.trim()) return;

		setMessages((prev) => [...prev, { sender: "user", text }]);
		setInputValue("");

		const lowerText = text.toLowerCase();
		let botResponse = predefinedQA.default;

		if (lowerText.includes("who") || lowerText.includes("about")) {
			botResponse = predefinedQA["who are you"];
		} else if (lowerText.includes("skill") || lowerText.includes("tech") || lowerText.includes("stack")) {
			botResponse = predefinedQA.skills;
		} else if (lowerText.includes("contact") || lowerText.includes("email") || lowerText.includes("hire") || lowerText.includes("reach") || lowerText.includes("phone")) {
			botResponse = predefinedQA.contact;
		} else if (lowerText.includes("experience") || lowerText.includes("work") || lowerText.includes("job") || lowerText.includes("gsoc") || lowerText.includes("intern")) {
			botResponse = predefinedQA.experience;
		} else if (lowerText.includes("project") || lowerText.includes("portfolio")) {
			botResponse = predefinedQA.projects;
		}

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
								<h3 className="font-semibold tracking-wide">Waleed&apos;s Assistant</h3>
							</div>
							<button onClick={() => setIsOpen(false)} className="hover:text-gray-300 transition-colors">
								<FontAwesomeIcon icon={faTimes} className="text-xl" />
							</button>
						</div>

						{/* Messages */}
						<div className="flex-1 overflow-y-auto p-4 space-y-4">
							{messages.map((msg, idx) => (
								<div
									key={idx}
									className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
								>
									<div
										className={`max-w-[80%] p-3 rounded-2xl text-sm ${
											msg.sender === "user"
												? "bg-black text-white rounded-br-none"
												: "bg-gray-100 text-gray-800 rounded-bl-none"
										}`}
									>
										{msg.text}
									</div>
								</div>
							))}
							<div ref={messagesEndRef} />
						</div>

						{/* Input */}
						<div className="p-3 border-t border-gray-200 bg-white/50 flex gap-2">
							<input
								type="text"
								value={inputValue}
								onChange={(e) => setInputValue(e.target.value)}
								onKeyDown={(e) => e.key === "Enter" && handleSend(inputValue)}
								placeholder="Ask about skills, projects..."
								className="flex-1 bg-transparent border border-gray-300 rounded-full px-4 py-2 text-sm focus:outline-none focus:border-black"
							/>
							<button
								onClick={() => handleSend(inputValue)}
								className="bg-black text-white w-10 h-10 rounded-full flex items-center justify-center hover:bg-gray-800 transition-colors"
							>
								<FontAwesomeIcon icon={faPaperPlane} />
							</button>
						</div>
					</motion.div>
				)}
			</AnimatePresence>

			{/* Toggle Button */}
			<motion.button
				whileHover={{ scale: 1.1 }}
				whileTap={{ scale: 0.9 }}
				onClick={() => setIsOpen(!isOpen)}
				className="bg-black text-white w-14 h-14 rounded-full shadow-lg flex items-center justify-center hover:bg-gray-800 transition-colors"
			>
				<FontAwesomeIcon icon={isOpen ? faTimes : faCommentDots} className="text-2xl" />
			</motion.button>
		</div>
	);
}
