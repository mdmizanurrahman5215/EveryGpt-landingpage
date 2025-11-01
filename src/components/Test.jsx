import React from 'react'

const Test = () => {
    const features = [
  {
    icon: "🛡️", // replace with image or react-icon
    title: "Undetectable AI Writing",
    desc: "Create human-like content with 0% AI detection score on academic integrity checks.",
    bg: "bg-green-500/20",
    textColor: "text-green-600",
  },
  {
    icon: "🔍",
    title: "Smart Research Assistant",
    desc: "Access web search, PDF analysis, and solve complex problems with detailed explanations.",
    bg: "bg-pink-500/20",
    textColor: "text-pink-600",
  },
  {
    icon: "💻",
    title: "Creative & Technical Expert",
    desc: "Optimize code, and get guidance for creative and technical projects.",
    bg: "bg-blue-500/20",
    textColor: "text-blue-600",
  },
  {
    icon: "💬",
    title: "Real-Time Conversations",
    desc: "Engage with users instantly, providing accurate responses and solutions in real-time.",
    bg: "bg-yellow-400/20",
    textColor: "text-yellow-600",
  },
  {
    icon: "🔄",
    title: "Personalized Interactions",
    desc: "Tailor responses based on user preferences, history, and context for customized experience.",
    bg: "bg-red-500/20",
    textColor: "text-red-600",
  },
];
  return (
     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {features.map((feature, idx) => (
        <div
          key={idx}
          className="bg-white rounded-lg shadow-md p-6 flex flex-col gap-4 hover:shadow-xl transition"
        >
          <div
            className={`w-10 h-10 flex items-center justify-center rounded-full ${feature.bg} ${feature.textColor} text-xl`}
          >
            {feature.icon}
          </div>
          <h3 className="text-lg font-bold">{feature.title}</h3>
          <p className="text-gray-600 text-sm">{feature.desc}</p>
        </div>
      ))}
    </div>
  )
}

export default Test