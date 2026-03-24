import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, User, ArrowRight, ArrowLeft, Share2, Bookmark, MessageCircle, ChevronRight } from 'lucide-react';
import { TiltCard } from '../components/TiltCard';

interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  category: string;
  image: string;
}

const blogPosts: BlogPost[] = [
  {
    id: 14,
    title: "Create Powerful AI Chatbots Quickly With Smart AI",
    excerpt: "Smart AI is designed to streamline the process of building advanced chatbots with minimal effort. Whether you’re creating a customer service bot, an e-commerce assistant, or a personalized interaction tool, this template offers an intuitive and powerful AI framework.",
    content: `
      <p>Smart AI is designed to streamline the process of building advanced chatbots with minimal effort. Whether you’re creating a customer service bot, an e-commerce assistant, or a personalized interaction tool, this template offers an intuitive and powerful AI framework that allows you to develop, deploy, and manage your AI chatbot seamlessly.</p>
      
      <h3>The 8 Pillars of AI Customer Service Automation</h3>
      <p>At ChatsHero, we've identified eight critical areas where AI is currently outperforming traditional manual processes, especially in high-stakes industries like real estate and professional services.</p>
      
      <ol>
        <li><strong>AI Auto Reply:</strong> Instant responses 24/7. No more waiting for a human to wake up or get back to their desk. Speed is the new currency in sales.</li>
        <li><strong>AI Appointment Booking:</strong> Our agents don't just chat; they close. By integrating directly with your calendar, they turn inquiries into confirmed bookings in seconds.</li>
        <li><strong>Google Sheets Integration:</strong> Automatically pass lead data to your spreadsheets. No more manual data entry or lost sticky notes.</li>
        <li><strong>Auto Follow-Up:</strong> The fortune is in the follow-up. AI ensures no lead is ever forgotten, sending perfectly timed reminders to keep the conversation going.</li>
        <li><strong>Smart Workload Distribution (Auto Assign):</strong> Automatically route conversations to the right team member based on expertise or availability.</li>
        <li><strong>Conversation Tagging:</strong> AI analyzes the intent of every message and tags it automatically (e.g., "High Intent," "Pricing Query," "Support").</li>
        <li><strong>Bulk Tracking:</strong> Manage and update thousands of conversations with a single click, providing mass updates without losing the personal touch.</li>
        <li><strong>Automated Review Collection:</strong> Build trust on autopilot by asking satisfied customers for reviews immediately after a successful interaction.</li>
      </ol>
      
      <h3>Why Real Estate is Leading the Charge</h3>
      <p>Real estate agents are seeing the biggest ROI from these tools. A Property AI Chatbot can handle hundreds of property inquiries simultaneously, qualify buyers based on their budget and location, and book viewings—all while the agent is out showing a house.</p>
      
      <h3>Conclusion: The Hybrid Future</h3>
      <p>While AI can handle 80% of repetitive tasks, the goal isn't to eliminate humans. It's to empower them. By automating the "boring" parts of customer service, you free your team to build deeper relationships and close bigger deals.</p>
    `,
    author: "ChatsHero Strategy Team",
    date: "March 22, 2026",
    category: "AI Strategy",
    image: "https://picsum.photos/seed/ai-future/800/450"
  },
  {
    id: 1,
    title: "WhatsApp Blasting: The Ultimate Guide to Reaching Customers Directly",
    excerpt: "Discover how WhatsApp blasting can transform your customer outreach and boost engagement rates by up to 80%. Learn the best practices for 2026.",
    content: `
      <p>In the rapidly evolving digital landscape of 2026, reaching your customers where they are most active is no longer just an advantage—it's a necessity. WhatsApp, with its billions of active users, has emerged as the premier channel for direct, high-engagement communication. This guide explores the power of "WhatsApp Blasting" and how ChatsHero is helping businesses leverage this tool ethically and effectively.</p>
      
      <h3>What is WhatsApp Blasting?</h3>
      <p>WhatsApp Blasting refers to the process of sending bulk messages to a large number of recipients simultaneously. Unlike traditional email marketing, which often suffers from low open rates and spam filters, WhatsApp messages boast an incredible 98% open rate, with most messages being read within minutes of delivery.</p>
      
      <h3>Why It Works</h3>
      <ul>
        <li><strong>Personalized Connection:</strong> WhatsApp feels more personal than email. It's where people talk to friends and family.</li>
        <li><strong>High Engagement:</strong> Interactive buttons and quick replies make it easy for customers to take action.</li>
        <li><strong>Multimedia Support:</strong> Send images, videos, and PDFs to provide a rich customer experience.</li>
      </ul>
      
      <h3>Best Practices for 2026</h3>
      <p>To succeed with WhatsApp Blasting, you must prioritize the customer experience. This means obtaining explicit consent (opt-in), providing clear value in every message, and ensuring you have a system in place to handle incoming replies—which is where ChatsHero's AI agents excel.</p>
    `,
    author: "ChatsHero Team",
    date: "March 20, 2026",
    category: "WhatsApp Marketing",
    image: "https://picsum.photos/seed/whatsapp/800/450"
  },
  {
    id: 2,
    title: "8 Tasks AI Can Replace in Your Customer Service Department",
    excerpt: "From answering FAQs to processing orders, see how AI is freeing up your human team for more complex tasks and higher-value work.",
    content: `
      <p>The role of AI in customer service has shifted from a futuristic concept to a present-day reality. Businesses that embrace AI are seeing significant improvements in efficiency and customer satisfaction. Here are 8 key tasks that ChatsHero's AI agents can handle for you right now.</p>
      
      <ol>
        <li><strong>Answering Frequently Asked Questions (FAQs):</strong> Instantly provide answers to common queries about pricing, hours, and services.</li>
        <li><strong>Order Tracking and Status Updates:</strong> Let customers check their order status without human intervention.</li>
        <li><strong>Lead Qualification:</strong> Ask the right questions to identify high-value prospects before passing them to sales.</li>
        <li><strong>Appointment Scheduling:</strong> Seamlessly integrate with your calendar to book meetings and demos.</li>
        <li><strong>Multilingual Support:</strong> Communicate with customers in their preferred language, including local dialects like Bahasa Rojak.</li>
        <li><strong>Initial Troubleshooting:</strong> Guide users through basic technical steps to resolve common issues.</li>
        <li><strong>Collecting Customer Feedback:</strong> Automatically send surveys and gather insights after an interaction.</li>
        <li><strong>24/7 Availability:</strong> Provide support even when your human team is offline.</li>
      </ol>
    `,
    author: "AI Strategy Expert",
    date: "March 18, 2026",
    category: "Customer Service",
    image: "https://picsum.photos/seed/customer-service/800/450"
  },
  {
    id: 3,
    title: "How AI Chatbots Understand Slang (Bahasa Rojak!)",
    excerpt: "Communication in Southeast Asia is unique. Learn how our AI models are trained to understand and respond to localized slang and dialects.",
    content: `
      <p>In Malaysia and Singapore, communication is rarely "textbook." We use a vibrant mix of languages and slang often referred to as "Bahasa Rojak" or "Singlish." For an AI to be truly effective in this region, it must understand more than just formal grammar—it must understand the culture.</p>
      
      <h3>The Challenge of Local Dialects</h3>
      <p>Traditional AI models often struggle with "lah," "leh," "jom," and the mixing of English, Malay, and Chinese. A customer might ask, "Boss, item ni ada stock lagi tak?" A standard AI might be confused, but a localized model knows exactly what they mean.</p>
      
      <h3>How ChatsHero Solves This</h3>
      <p>We train our AI agents on massive datasets of localized conversations. This allows them to recognize intent regardless of the slang used. The result is a conversation that feels natural, friendly, and uniquely local.</p>
    `,
    author: "Local Tech Analyst",
    date: "March 15, 2026",
    category: "AI Technology",
    image: "https://picsum.photos/seed/slang/800/450"
  },
  {
    id: 4,
    title: "AI HR Chatbot: Streamlining Recruitment and Employee Support",
    excerpt: "Automate your HR processes with intelligent chatbots that handle everything from onboarding to benefits inquiries.",
    content: `
      <p>Human Resources departments are often bogged down by repetitive administrative tasks. AI HR chatbots are changing the game by providing instant support to both candidates and employees.</p>
      
      <h3>Recruitment Automation</h3>
      <p>AI can screen resumes, answer candidate questions about company culture, and even schedule initial interviews. This speeds up the hiring process and ensures a better experience for applicants.</p>
      
      <h3>Employee Self-Service</h3>
      <p>From checking leave balances to understanding health benefits, employees can get answers instantly without waiting for an HR representative to reply. This improves employee satisfaction and allows HR teams to focus on strategic initiatives.</p>
    `,
    author: "HR Tech Specialist",
    date: "March 12, 2026",
    category: "HR Tech",
    image: "https://picsum.photos/seed/hr-tech/800/450"
  },
  {
    id: 5,
    title: "Motor AI Chatbot: Revolutionizing the Automotive Industry",
    excerpt: "How car dealerships are using AI to drive sales, book test drives, and improve customer service in the digital age.",
    content: `
      <p>The automotive industry is seeing a massive shift towards digital-first customer journeys. Car buyers now do most of their research online before ever visiting a showroom. Motor AI chatbots are the perfect bridge between online research and offline sales.</p>
      
      <h3>Key Features for Dealerships</h3>
      <ul>
        <li><strong>Virtual Showroom Tours:</strong> Let customers explore car features through chat.</li>
        <li><strong>Test Drive Booking:</strong> Instant scheduling based on vehicle availability.</li>
        <li><strong>Service Reminders:</strong> Automatically notify customers when their car is due for maintenance.</li>
        <li><strong>Trade-in Valuations:</strong> Provide instant estimates for old vehicles.</li>
      </ul>
    `,
    author: "Auto Industry Analyst",
    date: "March 10, 2026",
    category: "Automotive",
    image: "https://picsum.photos/seed/automotive/800/450"
  },
  {
    id: 6,
    title: "5 Must-Have Automation Tools for Every Modern Business",
    excerpt: "Stay competitive with these essential tools that automate repetitive tasks and scale your operations.",
    content: `
      <p>Automation is no longer a luxury—it's a survival requirement for modern businesses. Here are the top 5 tools you should be using to stay ahead.</p>
      
      <ol>
        <li><strong>ChatsHero AI:</strong> For omnichannel customer engagement and sales automation.</li>
        <li><strong>Zapier:</strong> To connect all your different apps and automate workflows.</li>
        <li><strong>HubSpot:</strong> For automated CRM and marketing funnels.</li>
        <li><strong>Canva:</strong> For automated design templates and brand consistency.</li>
        <li><strong>QuickBooks:</strong> For automated accounting and financial reporting.</li>
      </ol>
    `,
    author: "Growth Hacker",
    date: "March 08, 2026",
    category: "Automation",
    image: "https://picsum.photos/seed/automation/800/450"
  },
  {
    id: 7,
    title: "AI Chatbot in the Supplement Industry: Personalized Health",
    excerpt: "Learn how supplement brands are using AI to provide personalized health recommendations and boost customer loyalty.",
    content: `
      <p>The health and wellness industry is deeply personal. Customers often have specific questions about ingredients, dosages, and compatibility with their lifestyle. AI chatbots are providing personalized advice at a scale that was previously impossible.</p>
      
      <h3>Personalized Recommendations</h3>
      <p>By asking a few simple questions about a user's health goals, AI can recommend the perfect supplement stack. This guided selling approach significantly increases conversion rates and customer trust.</p>
    `,
    author: "Health Tech Writer",
    date: "March 05, 2026",
    category: "E-commerce",
    image: "https://picsum.photos/seed/supplement/800/450"
  },
  {
    id: 8,
    title: "AI Loan Chatbot: Simplifying the Lending Process",
    excerpt: "Speed up loan applications and improve approval rates with AI-driven financial assistants.",
    content: `
      <p>Applying for a loan can be a daunting and time-consuming process. AI loan chatbots are simplifying this by guiding users through the application step-by-step, answering questions in real-time, and ensuring all necessary data is collected accurately.</p>
      
      <h3>Benefits for Lenders</h3>
      <p>AI can perform initial credit checks and verify documentation instantly, reducing the workload on loan officers and providing customers with faster decisions.</p>
    `,
    author: "Fintech Expert",
    date: "March 02, 2026",
    category: "Fintech",
    image: "https://picsum.photos/seed/fintech/800/450"
  },
  {
    id: 9,
    title: "AI Online Gaming: Enhancing Player Experience with Chatbots",
    excerpt: "Discover how online gaming platforms are using AI to handle player support, game tips, and community management.",
    content: `
      <p>The online gaming industry is one of the most demanding environments for customer support. Players expect instant responses, 24/7, across multiple time zones. AI chatbots are the perfect solution for this high-pressure industry.</p>
      
      <h3>Instant Player Support</h3>
      <p>Whether it's a technical glitch, a billing inquiry, or a question about game mechanics, AI can provide immediate answers. This keeps players in the game and reduces frustration.</p>
      
      <h3>Community Management</h3>
      <p>AI can also help moderate community chats, ensuring a safe and positive environment for all players by automatically filtering out toxic behavior and spam.</p>
    `,
    author: "Gaming Tech Guru",
    date: "February 28, 2026",
    category: "Gaming",
    image: "https://picsum.photos/seed/gaming/800/450"
  },
  {
    id: 10,
    title: "Property AI Chatbot: The Future of Real Estate Sales",
    excerpt: "How real estate agents are using AI to qualify leads, schedule viewings, and provide instant property information.",
    content: `
      <p>Real estate is a high-stakes, information-heavy industry. Potential buyers often have dozens of questions before they are even willing to schedule a viewing. Property AI chatbots are helping agents handle this initial inquiry phase more efficiently.</p>
      
      <h3>Lead Qualification at Scale</h3>
      <p>AI can ask potential buyers about their budget, preferred location, and must-have features. This allows agents to focus their time on the most serious and qualified prospects.</p>
      
      <h3>Instant Property Details</h3>
      <p>Instead of waiting for an agent to call back, buyers can get instant details on floor plans, amenities, and pricing directly through the chatbot.</p>
    `,
    author: "Real Estate Innovator",
    date: "February 25, 2026",
    category: "Real Estate",
    image: "https://picsum.photos/seed/property/800/450"
  },
  {
    id: 11,
    title: "Direct TikTok Lead Forms to WhatsApp: A Game Changer",
    excerpt: "Learn how to connect your TikTok lead ads directly to WhatsApp for instant follow-ups and higher conversion rates.",
    content: `
      <p>TikTok has become a massive source of leads for businesses, but the speed of follow-up is critical. If you wait hours to contact a lead, they've likely already moved on. Connecting TikTok Lead Forms directly to WhatsApp is the ultimate solution.</p>
      
      <h3>Instant Engagement</h3>
      <p>The moment a user submits their info on TikTok, they receive a personalized message on WhatsApp. This immediate connection significantly increases the chances of conversion.</p>
      
      <h3>Automated Follow-ups</h3>
      <p>With ChatsHero, you can set up automated follow-up sequences to nurture leads until they are ready to buy.</p>
    `,
    author: "Social Media Strategist",
    date: "February 22, 2026",
    category: "Social Media",
    image: "https://picsum.photos/seed/tiktok/800/450"
  },
  {
    id: 12,
    title: "Traditional Chatbot vs Modern AI Chatbot: What's the Difference?",
    excerpt: "Why rule-based chatbots are failing and how Generative AI is creating truly human-like conversations.",
    content: `
      <p>Not all chatbots are created equal. If you've ever been frustrated by a bot that only understands specific keywords, you've encountered a traditional "rule-based" chatbot. Modern AI chatbots are fundamentally different.</p>
      
      <h3>The Rule-Based Era</h3>
      <p>Traditional bots follow a rigid decision tree. If a user says something outside of the pre-defined rules, the bot breaks. They feel robotic and often lead to a poor customer experience.</p>
      
      <h3>The Generative AI Revolution</h3>
      <p>Modern AI agents, like those powered by ChatsHero, use Large Language Models (LLMs) to understand context, intent, and nuance. They can handle complex queries, admit when they don't know something, and even use humor—making them feel like a real member of your team.</p>
    `,
    author: "AI Researcher",
    date: "February 20, 2026",
    category: "AI Education",
    image: "https://picsum.photos/seed/ai-comparison/800/450"
  },
  {
    id: 13,
    title: "E-commerce AI Chatbot x WhatsApp: The Perfect Duo",
    excerpt: "Boost your online store's sales with the powerful combination of AI-driven chat and WhatsApp's direct reach.",
    content: `
      <p>For e-commerce businesses, the goal is simple: reduce friction and increase sales. The combination of AI and WhatsApp is the most effective way to achieve this in 2026.</p>
      
      <h3>Abandoned Cart Recovery</h3>
      <p>Instead of sending an email that gets lost in an inbox, send a friendly WhatsApp reminder with a direct link to checkout. This has been shown to recover up to 3x more carts than email alone.</p>
      
      <h3>Personalized Shopping Assistant</h3>
      <p>Let your AI agent act as a personal shopper, recommending products based on the user's preferences and past purchases.</p>
    `,
    author: "E-commerce Specialist",
    date: "February 18, 2026",
    category: "E-commerce",
    image: "https://picsum.photos/seed/ecommerce-ai/800/450"
  }
];

const Blog: React.FC = () => {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const allPosts = blogPosts;

  if (selectedPost) {
    return (
      <div className="min-h-screen bg-white pt-32 pb-20">
        <div className="max-w-4xl mx-auto px-6">
          <motion.button 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            onClick={() => setSelectedPost(null)}
            className="flex items-center gap-2 text-slate-500 hover:text-blue-600 transition-colors mb-12 font-bold text-sm uppercase tracking-widest"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Blog
          </motion.button>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="flex items-center gap-4 mb-8">
              <span className="px-4 py-1.5 bg-blue-50 text-blue-600 rounded-full text-[10px] font-black uppercase tracking-widest border border-blue-100">
                {selectedPost.category}
              </span>
              <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
                <Calendar className="w-4 h-4" />
                {selectedPost.date}
              </div>
            </div>

            <h1 className="text-4xl md:text-6xl font-black text-slate-900 mb-10 leading-tight tracking-tighter font-display">
              {selectedPost.title}
            </h1>

            <div className="flex items-center justify-between py-8 border-y border-slate-100 mb-12">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold">
                  {selectedPost.author[0]}
                </div>
                <div>
                  <p className="font-bold text-slate-900">{selectedPost.author}</p>
                  <p className="text-xs text-slate-500 uppercase tracking-widest font-bold">Author</p>
                </div>
              </div>
              <div className="flex gap-4">
                <button className="p-3 rounded-xl border border-slate-200 text-slate-400 hover:text-blue-600 hover:border-blue-200 transition-all">
                  <Share2 className="w-5 h-5" />
                </button>
                <button className="p-3 rounded-xl border border-slate-200 text-slate-400 hover:text-blue-600 hover:border-blue-200 transition-all">
                  <Bookmark className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="aspect-video rounded-[3rem] overflow-hidden mb-16 shadow-2xl border border-slate-100">
              <img 
                src={selectedPost.image} 
                alt={selectedPost.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            <div 
              className="prose prose-lg prose-slate max-w-none prose-headings:font-display prose-headings:font-black prose-p:text-slate-600 prose-p:leading-relaxed prose-li:text-slate-600"
              dangerouslySetInnerHTML={{ __html: selectedPost.content }}
            />

            <div className="mt-24 p-12 bg-slate-50 rounded-[3rem] border border-slate-200 text-center">
              <MessageCircle className="w-12 h-12 text-blue-600 mx-auto mb-6" />
              <h3 className="text-2xl font-bold text-slate-900 mb-4 font-display">Want to see ChatsHero in action?</h3>
              <p className="text-slate-600 mb-8 max-w-lg mx-auto">
                Join thousands of businesses scaling their customer support and sales with our Malaysia-first AI agents.
              </p>
              <button className="px-10 py-4 bg-blue-600 text-white font-black rounded-2xl hover:bg-blue-700 transition-all shadow-xl active:scale-95 tracking-widest uppercase text-xs">
                Get Started Now
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-24 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 bg-blue-50 border border-blue-100 text-blue-600 text-[10px] font-bold tracking-[0.3em] uppercase rounded-full mb-10"
          >
            <span>Our Blog</span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-black tracking-tighter text-slate-900 mb-10 font-display leading-[1.1]"
          >
            Create Powerful AI Chatbots <br /><span className="text-blue-600">Quickly With Smart AI</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-slate-600 max-w-2xl font-medium leading-relaxed"
          >
            <span className="font-black text-slate-900">Smart AI</span> is designed to streamline the process of building advanced <span className="text-blue-600">chatbots</span> with minimal effort. Whether you’re creating a customer service bot, an e-commerce assistant, or a personalized interaction tool, this template offers an intuitive and powerful AI framework that allows you to develop, deploy, and manage your AI chatbot seamlessly.
          </motion.p>
        </div>

        {/* Grid Posts */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {allPosts.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              onClick={() => setSelectedPost(post)}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[16/10] rounded-[2.5rem] overflow-hidden mb-8 bg-slate-100 border border-slate-100 shadow-sm">
                <img 
                  src={post.image} 
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-6 left-6">
                  <span className="px-4 py-1.5 bg-white/90 backdrop-blur-md rounded-full text-[9px] font-black uppercase tracking-widest text-blue-600 shadow-sm">
                    {post.category}
                  </span>
                </div>
              </div>
              
              <div className="space-y-5 px-2">
                <div className="flex items-center gap-5 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-3.5 h-3.5" />
                    {post.date}
                  </div>
                  <div className="flex items-center gap-2">
                    <User className="w-3.5 h-3.5" />
                    {post.author}
                  </div>
                </div>
                
                <h2 className="text-2xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors leading-tight font-display">
                  {post.title}
                </h2>
                
                <p className="text-slate-600 line-clamp-2 leading-relaxed font-light">
                  {post.excerpt}
                </p>
                
                <div className="pt-4">
                  <span className="inline-flex items-center gap-2 text-[11px] font-black uppercase tracking-widest text-slate-900 group-hover:gap-4 transition-all">
                    Read More <ArrowRight className="w-4 h-4 text-blue-600" />
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Other Solutions Section (Dark Theme) */}
      <section className="py-32 px-6 bg-slate-950 relative overflow-hidden">
        {/* Background Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-[500px] bg-blue-600/10 blur-[120px] rounded-full pointer-events-none z-0" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[10px] font-bold tracking-[0.3em] uppercase rounded-full mb-8">
              <span>More Capabilities</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6 tracking-tighter font-display">
              Other Solutions We Provide
            </h2>
            <p className="text-lg text-slate-400 leading-relaxed font-light">
              Extend your AI agent's capabilities with our powerful add-ons and integrations.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 md:gap-6">
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }} className="group cursor-pointer flex flex-col gap-6">
              <TiltCard className="h-full">
                {/* Cover Photo Part */}
                <div className="relative h-64 rounded-3xl p-6 overflow-hidden bg-gradient-to-br from-[#A78BFA] to-[#6366F1] shadow-lg flex flex-col transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-2xl border border-white/10">
                  {/* Shine Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/20 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                  
                  <div className="relative z-10 max-w-[85%]">
                    <h3 className="text-xl font-semibold text-white mb-1 leading-tight tracking-tight">AI Receipt Scanner</h3>
                    <p className="text-white/90 text-sm leading-snug font-medium">Extract data from receipts and invoices.</p>
                  </div>
                  
                  <img src="https://picsum.photos/seed/receipt/400/300" alt="Receipt Scanner" className="absolute -bottom-4 -right-4 w-40 h-40 object-cover rounded-2xl transform group-hover:scale-110 group-hover:-translate-y-2 group-hover:-translate-x-2 transition-all duration-500 shadow-xl border-4 border-white/20" referrerPolicy="no-referrer" />
                </div>
                
                {/* Blog Text Part */}
                <div className="flex flex-col gap-4 px-2 mt-6">
                  <h4 className="text-2xl font-bold text-white leading-tight group-hover:text-blue-400 transition-colors">How AI is Transforming Malaysian SMEs in 2026</h4>
                  <div className="flex items-center text-xs font-bold text-slate-400 tracking-[0.2em] uppercase group-hover:text-blue-400 transition-colors">
                    Read More <ChevronRight className="w-4 h-4 ml-1" />
                  </div>
                </div>
              </TiltCard>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.2 }} className="group cursor-pointer flex flex-col gap-6">
              <TiltCard className="h-full">
                {/* Cover Photo Part */}
                <div className="relative h-64 rounded-3xl p-6 overflow-hidden bg-gradient-to-br from-[#7DD3FC] to-[#0EA5E9] shadow-lg flex flex-col transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-2xl border border-white/10">
                  {/* Shine Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/20 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                  
                  <div className="relative z-10 max-w-[85%]">
                    <h3 className="text-xl font-semibold text-white mb-1 leading-tight tracking-tight">Pass Data to Shopify</h3>
                    <p className="text-white/90 text-sm leading-snug font-medium">Seamlessly sync orders and inventory.</p>
                  </div>
                  
                  <img src="https://picsum.photos/seed/shopify/400/300" alt="Shopify Sync" className="absolute -bottom-4 -right-4 w-40 h-40 object-cover rounded-2xl transform group-hover:scale-110 group-hover:-translate-y-2 group-hover:-translate-x-2 transition-all duration-500 shadow-xl border-4 border-white/20" referrerPolicy="no-referrer" />
                </div>
                
                {/* Blog Text Part */}
                <div className="flex flex-col gap-4 px-2 mt-6">
                  <h4 className="text-2xl font-bold text-white leading-tight group-hover:text-blue-400 transition-colors">5 Ways to Automate Your WhatsApp Business Sales</h4>
                  <div className="flex items-center text-xs font-bold text-slate-400 tracking-[0.2em] uppercase group-hover:text-blue-400 transition-colors">
                    Read More <ChevronRight className="w-4 h-4 ml-1" />
                  </div>
                </div>
              </TiltCard>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.3 }} className="group cursor-pointer flex flex-col gap-6">
              <TiltCard className="h-full">
                {/* Cover Photo Part */}
                <div className="relative h-64 rounded-3xl p-6 overflow-hidden bg-gradient-to-br from-[#F472B6] via-[#FDE047] to-[#6EE7B7] shadow-lg flex flex-col transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-2xl border border-white/10">
                  {/* Shine Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/20 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                  
                  <div className="relative z-10 max-w-[85%]">
                    <h3 className="text-xl font-semibold text-white mb-1 leading-tight tracking-tight">Pass Data to Notion</h3>
                    <p className="text-white/90 text-sm leading-snug font-medium">Organize leads and tasks in workspaces.</p>
                  </div>
                  
                  <img src="https://picsum.photos/seed/notion/400/300" alt="Notion Sync" className="absolute -bottom-4 -right-4 w-40 h-40 object-cover rounded-2xl transform group-hover:scale-110 group-hover:-translate-y-2 group-hover:-translate-x-2 transition-all duration-500 shadow-xl border-4 border-white/20" referrerPolicy="no-referrer" />
                </div>
                
                {/* Blog Text Part */}
                <div className="flex flex-col gap-4 px-2 mt-6">
                  <h4 className="text-2xl font-bold text-white leading-tight group-hover:text-blue-400 transition-colors">Case Study: How an Aesthetic Clinic Grew 300% with AI</h4>
                  <div className="flex items-center text-xs font-bold text-slate-400 tracking-[0.2em] uppercase group-hover:text-blue-400 transition-colors">
                    Read More <ChevronRight className="w-4 h-4 ml-1" />
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-32 p-16 bg-slate-900 rounded-[4rem] text-center relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600 blur-[120px] rounded-full" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-600 blur-[120px] rounded-full" />
          </div>
          
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6 font-display tracking-tight">
              Get the latest insights <br />delivered to your inbox
            </h2>
            <p className="text-slate-400 mb-10 text-lg font-light">
              Join 5,000+ forward-thinking business leaders who receive our weekly digest on AI and automation.
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="flex-1 px-6 py-4 bg-white/10 border border-white/10 rounded-2xl text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              />
              <button className="px-8 py-4 bg-blue-600 text-white font-black rounded-2xl hover:bg-blue-700 transition-all shadow-xl active:scale-95 tracking-widest uppercase text-xs">
                Subscribe
              </button>
            </form>
            <p className="mt-6 text-[10px] text-slate-500 uppercase tracking-[0.2em] font-bold">
              No spam. Just pure innovation.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Blog;
