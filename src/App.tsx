import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowDown, HelpCircle, ArrowRight, Music, HeartHandshake, CheckCircle2, ChevronDown, ChevronUp } from 'lucide-react';
import BackgroundParticles from './components/BackgroundParticles';
import AudioPlayer from './components/AudioPlayer';
import SectionContainer from './components/SectionContainer';
import TypingAnimation from './components/TypingAnimation';
import ApologyTypewriter from './components/ApologyTypewriter';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [startAudioOnInteraction, setStartAudioOnInteraction] = useState(false);
  const [unlockedSection1, setUnlockedSection1] = useState(false);
  const [unlockedRemaining, setUnlockedRemaining] = useState(false);
  const [finalChoice, setFinalChoice] = useState<'yes' | 'no' | null>(null);
  const [apologyFinished, setApologyFinished] = useState(false);

  // Refs for smooth scrolling actions
  const section1Ref = useRef<HTMLDivElement | null>(null);
  const section2Ref = useRef<HTMLDivElement | null>(null);
  const section3Ref = useRef<HTMLDivElement | null>(null);
  const section4Ref = useRef<HTMLDivElement | null>(null);
  const section5Ref = useRef<HTMLDivElement | null>(null);
  const finalChoiceSectionRef = useRef<HTMLDivElement | null>(null);
  const finalChoiceRef = useRef<HTMLDivElement | null>(null);

  // Scroll helper functions
  const scrollToSection = (ref: { current: HTMLDivElement | null }) => {
    ref.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Simulate premium soft loading sequence on start
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1800);
    return () => clearTimeout(timer);
  }, []);

  const handleContinue = () => {
    // Automatically initialize/trigger the synthesizer on user's very first intent
    setStartAudioOnInteraction(true);
    setUnlockedSection1(true);
    
    // Smooth scroll down to section 1 shortly after state updates
    setTimeout(() => {
      section1Ref.current?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handleUnderstand = () => {
    setUnlockedRemaining(true);
    
    // Smooth scroll down to Section 2 (Apology)
    setTimeout(() => {
      section2Ref.current?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handleFinalChoice = (choice: 'yes' | 'no') => {
    setFinalChoice(choice);
    // Smooth scroll slightly down to reveal the choice outcome perfectly
    setTimeout(() => {
      finalChoiceRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <div className="relative min-h-screen w-full bg-[#F8FAFC] text-[#333333] selection:bg-purple-100 selection:text-purple-900 overflow-x-hidden font-sans">
      {/* Background Decorative Elements */}
      <div className="absolute top-[-10%] left-[-5%] w-[400px] h-[400px] bg-[#DBEAFE] rounded-full blur-[100px] opacity-40 pointer-events-none z-0"></div>
      <div className="absolute bottom-[-10%] right-[-5%] w-[500px] h-[500px] bg-[#E9D5FF] rounded-full blur-[120px] opacity-40 pointer-events-none z-0"></div>
      <div className="absolute top-1/2 left-1/4 w-4 h-4 bg-white rounded-full opacity-60 animate-pulse pointer-events-none z-0"></div>
      <div className="absolute top-1/3 right-1/4 w-3 h-3 bg-white rounded-full opacity-40 pointer-events-none z-0"></div>

      {/* Absolute background element for peaceful floating particles */}
      <BackgroundParticles />

      {/* Floating Audio controller (Web Audio API Synthesizer) */}
      <AudioPlayer shouldStartOnInteraction={startAudioOnInteraction} />

      {/* Loading overlay */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            id="loading-screen"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="fixed inset-0 bg-[#F8FAFC] z-[100] flex flex-col justify-center items-center"
          >
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: [0, 1, 1, 0.4], y: 0 }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
              className="text-center"
            >
              <h2 className="font-serif text-2xl md:text-3xl tracking-wide text-slate-600 italic">
                Loading...
              </h2>
              <div className="w-12 h-[1px] bg-purple-200 mx-auto mt-4 rounded-full" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content Containers */}
      {!isLoading && (
        <div className="relative w-full max-w-4xl mx-auto flex flex-col items-center">
          
          {/* Top Navigation Bar */}
          <nav className="z-10 flex justify-between items-center px-12 py-8 w-full">
            <span className="text-[11px] uppercase tracking-[0.3em] font-semibold text-slate-400">One Last Message</span>
          </nav>

          {/* ================= OPENING SCREEN ================= */}
          <SectionContainer id="opening-screen" className="flex flex-col justify-center items-center text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
              className="glass-card max-w-2xl w-full p-10 md:p-16 rounded-[32px] shadow-sm border border-white/40 text-center flex flex-col items-center"
            >
              <span className="text-[11px] font-mono tracking-widest text-purple-400 uppercase mb-4 block">
                A quiet message
              </span>
              
              <h1 className="font-serif text-4xl md:text-6xl text-[#333333] font-medium tracking-tight mb-6">
                Hi, Palak.
              </h1>
              
              <div className="w-16 h-[1.5px] bg-gradient-to-r from-blue-200 via-purple-300 to-blue-200 rounded-full mb-8" />
              
              <p className="text-base md:text-lg text-slate-600 leading-relaxed max-w-md mb-4 font-normal">
                Thank you for giving this website a few minutes of your time.
              </p>
              
              <p className="text-xs font-mono text-slate-400 mb-10 leading-relaxed italic">
                You never had to open this, so thank you.
              </p>

              <button
                id="continue-button"
                onClick={handleContinue}
                className="group relative flex items-center gap-2 px-8 py-3.5 bg-slate-800 hover:bg-purple-900 text-white rounded-full text-xs font-medium uppercase tracking-widest transition-all duration-300 shadow-md hover:shadow-lg active:scale-98 cursor-pointer overflow-hidden"
              >
                <span>Continue</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" />
              </button>
            </motion.div>
          </SectionContainer>

          {/* ================= SECTION 1 — WHY A WEBSITE? ================= */}
          {unlockedSection1 && (
            <div ref={section1Ref} className="w-full">
              <SectionContainer id="section-1" className="flex flex-col justify-center items-center">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, ease: "easeOut" }}
                  className="glass-card max-w-2xl w-full p-10 md:p-14 rounded-[32px] shadow-sm border border-white/40 text-center flex flex-col items-center"
                >
                  <h2 className="font-serif text-2xl md:text-3.5xl text-[#333333] font-medium tracking-tight mb-8">
                    Why did I make this?
                  </h2>
                  
                  <div className="space-y-6 max-w-lg mb-10">
                    <p className="text-slate-600 text-sm md:text-base leading-relaxed">
                      I knew I wouldn't be able to explain everything properly in person.
                    </p>
                    <p className="text-slate-600 text-sm md:text-base leading-relaxed">
                      Rather than disturbing you with a long conversation, I thought writing everything here would be a better way.
                    </p>
                    <p className="text-slate-600 text-sm md:text-base leading-relaxed">
                      You can read this at your own pace.
                    </p>
                    <p className="text-slate-600 text-sm md:text-base leading-relaxed font-medium text-slate-700">
                      There is no pressure to agree with anything written here.
                    </p>
                  </div>

                  <button
                    id="understand-button"
                    onClick={handleUnderstand}
                    className="flex items-center gap-2 px-7 py-3 bg-white/80 hover:bg-white text-slate-800 hover:text-purple-800 border border-slate-200/60 rounded-full text-xs font-mono tracking-wide transition-all duration-300 shadow-xs hover:shadow-md cursor-pointer active:scale-98"
                  >
                    <span>I Understand</span>
                    <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
                  </button>
                </motion.div>
              </SectionContainer>
            </div>
          )}

          {/* ================= REMAINING STORY SECTIONS ================= */}
          {unlockedRemaining && (
            <div className="w-full flex flex-col items-center">
              
              {/* ================= SECTION 2 — MY APOLOGY ================= */}
              <div ref={section2Ref} className="w-full">
                <SectionContainer id="section-2" className="flex flex-col justify-center items-center pb-24 md:pb-32">
                  <div className="bg-white/60 backdrop-blur-xl border border-white/60 rounded-[40px] p-10 md:p-14 shadow-lg flex flex-col justify-center text-center items-center w-full max-w-2xl">
                    <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-slate-400 mb-6 block">
                      Section 2 — Apology
                    </span>
                    <h2 className="font-serif text-3xl md:text-4.5xl text-slate-800 font-medium tracking-tight mb-10 min-h-[48px]">
                      <TypingAnimation text="I'm Sorry." speed={130} delay={600} className="font-serif text-slate-800 font-medium italic text-purple-700/90" />
                    </h2>
                    
                    <ApologyTypewriter onComplete={() => setApologyFinished(true)} />

                    <AnimatePresence>
                      {apologyFinished && (
                        <motion.div
                          initial={{ opacity: 0, y: 15 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 1, ease: "easeOut" }}
                          className="mt-12 flex flex-col items-center"
                        >
                          <motion.button
                            onClick={() => scrollToSection(section3Ref)}
                            className="px-8 py-3.5 bg-gradient-to-r from-[#A78BFA] to-[#60A5FA] text-white rounded-full font-semibold text-xs font-mono tracking-widest uppercase shadow-lg shadow-purple-200/40 hover:shadow-purple-300/60 transition-shadow duration-300 flex items-center gap-2 cursor-pointer"
                            animate={{ y: [0, -5, 0] }}
                            transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
                            whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(167, 139, 250, 0.6)" }}
                            whileTap={{ scale: 0.95 }}
                          >
                            <span>Continue ↓</span>
                            <ChevronDown className="w-4 h-4 animate-bounce text-white" />
                          </motion.button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </SectionContainer>
              </div>

              {/* ================= SECTION 3 — SOMETHING IMPORTANT ================= */}
              <div ref={section3Ref} className="w-full">
                <SectionContainer id="section-3" className="flex flex-col justify-center items-center">
                  <div className="glass-card max-w-2xl w-full p-10 md:p-14 rounded-[32px] shadow-sm border border-white/40 text-center flex flex-col items-center">
                    <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-slate-400 mb-6 block">
                      Section 3 — Something Important
                    </span>
                    <h2 className="font-serif text-2xl md:text-3.5xl text-slate-800 font-medium tracking-tight mb-8">
                      What I want you to know
                    </h2>
                    
                    <div className="w-12 h-[1px] bg-slate-200 mb-8" />

                    <div className="space-y-6 max-w-lg text-slate-600 text-sm md:text-base leading-relaxed mb-10">
                      <p>This website isn't here to make you feel guilty.</p>
                      <p>It isn't here to ask for another chance.</p>
                      <p>It isn't here to change your decision.</p>
                      <p className="text-slate-800 font-medium">
                        I simply didn't want my final words to remain misunderstandings.
                      </p>
                      <p>
                        Whether you forgive me or not will always be your decision.
                      </p>
                      <p className="text-purple-600/90 font-medium italic">
                        I respect that.
                      </p>
                    </div>

                    <button
                      onClick={() => scrollToSection(section4Ref)}
                      className="px-6 py-2.5 rounded-full glass-card hover:bg-white/60 active:scale-95 transition-all duration-300 shadow-xs border border-white/40 cursor-pointer text-slate-600 hover:text-purple-700 flex items-center gap-2 text-xs font-mono tracking-wider hover:shadow-md hover:scale-[1.02] hover:border-purple-200 hover:shadow-purple-200/40"
                    >
                      <span>Continue ↓</span>
                      <ChevronDown className="w-3.5 h-3.5 animate-bounce text-purple-500" />
                    </button>
                  </div>
                </SectionContainer>
              </div>

              {/* ================= SECTION 4 — THANK YOU ================= */}
              <div ref={section4Ref} className="w-full">
                <SectionContainer id="section-4" className="flex flex-col justify-center items-center">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.98 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.4 }}
                    className="glass-card max-w-2xl w-full p-10 md:p-16 rounded-[32px] shadow-sm border border-white/40 text-center flex flex-col items-center"
                  >
                    <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-slate-400 mb-6 block">
                      Section 4 — Thank You
                    </span>
                    <h2 className="font-serif text-2xl md:text-3.5xl text-slate-800 mb-8 font-medium italic">
                      Thank You
                    </h2>
                    
                    <div className="space-y-5 max-w-lg text-slate-600 text-sm md:text-base leading-relaxed mb-10">
                      <p className="text-slate-800 font-medium">
                        Thank you for every memory we shared.
                      </p>
                      <p>No matter how things ended,</p>
                      <p>those memories will always remain a part of my life.</p>
                      
                      <div className="py-2" />
                      
                      <p className="text-slate-800 font-medium text-base">
                        I genuinely hope your future is full of:
                      </p>
                      
                      {/* Quiet list of wishes */}
                      <div className="flex flex-col sm:flex-row justify-center items-center gap-3 sm:gap-6 pt-2 text-xs font-mono tracking-wider text-slate-500">
                        <span className="px-3 py-1.5 bg-white/50 rounded-full border border-purple-100/50">
                          happiness
                        </span>
                        <span className="px-3 py-1.5 bg-white/50 rounded-full border border-blue-100/50">
                          peace
                        </span>
                        <span className="px-3 py-1.5 bg-white/50 rounded-full border border-purple-100/50">
                          good health
                        </span>
                        <span className="px-3 py-1.5 bg-white/50 rounded-full border border-blue-100/50">
                          success
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() => scrollToSection(section5Ref)}
                      className="px-6 py-2.5 rounded-full glass-card hover:bg-white/60 active:scale-95 transition-all duration-300 shadow-xs border border-white/40 cursor-pointer text-slate-600 hover:text-purple-700 flex items-center gap-2 text-xs font-mono tracking-wider hover:shadow-md hover:scale-[1.02] hover:border-purple-200 hover:shadow-purple-200/40"
                    >
                      <span>Continue ↓</span>
                      <ChevronDown className="w-3.5 h-3.5 animate-bounce text-purple-500" />
                    </button>
                  </motion.div>
                </SectionContainer>
              </div>

              {/* ================= SECTION 5 — GOODBYE (Dark elegant section) ================= */}
              <div ref={section5Ref} className="w-full">
                <section
                  id="section-5"
                  className="w-full min-h-screen py-24 px-6 relative z-10 flex flex-col justify-center items-center"
                >
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="bg-[#333333] max-w-2xl w-full p-10 md:p-16 rounded-[32px] shadow-lg text-center flex flex-col items-center text-white"
                  >
                    <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-slate-400 mb-6">
                      Section 5 — Goodbye
                    </span>
                    
                    <h2 className="font-serif text-3xl md:text-4.5xl text-white font-medium tracking-tight mb-8 italic">
                      This is my final message.
                    </h2>
                    
                    <div className="w-12 h-[1px] bg-white/20 mb-8" />

                    <div className="space-y-6 max-w-md text-slate-300 text-sm md:text-base leading-relaxed mb-10">
                      <p>After this,</p>
                      <p className="text-white font-medium">I'll respect whatever you decide.</p>
                      <p>I won't ask for another explanation.</p>
                      <p>I won't ask you to change your mind.</p>
                      <p className="text-purple-200">I only wanted to apologize properly.</p>
                      <p className="italic text-slate-400">Thank you for reading.</p>
                    </div>

                    <button
                      onClick={() => scrollToSection(finalChoiceSectionRef)}
                      className="px-6 py-2.5 rounded-full bg-white/10 hover:bg-white/20 active:scale-95 transition-all duration-300 shadow-xs border border-white/10 cursor-pointer text-white flex items-center gap-2 text-xs font-mono tracking-wider hover:shadow-md hover:scale-[1.02] hover:border-white/30"
                    >
                      <span>Continue ↓</span>
                      <ChevronDown className="w-3.5 h-3.5 animate-bounce text-purple-300" />
                    </button>
                  </motion.div>
                </section>
              </div>

              {/* ================= FINAL CHOICE ================= */}
              <div ref={finalChoiceSectionRef} className="w-full">
                <SectionContainer id="final-choice-section" className="flex flex-col justify-center items-center">
                  <div className="glass-card max-w-2xl w-full p-10 md:p-14 rounded-[32px] shadow-sm border border-white/40 text-center flex flex-col items-center">
                    <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-slate-400 mb-6 block">
                      Final Choice
                    </span>
                    <h2 className="font-serif text-xl md:text-2xl text-slate-800 leading-relaxed max-w-md mb-8">
                      Thank you for reading till the end.
                      <span className="block mt-2 text-slate-500 font-serif text-lg">
                        That's all I wanted to say.
                      </span>
                    </h2>

                    {/* Yes/No Button Panel */}
                    {finalChoice === null ? (
                      <div className="flex flex-col sm:flex-row items-center gap-4 w-full max-w-xs" id="final-choice-buttons">
                        <button
                          id="final-yes-button"
                          onClick={() => handleFinalChoice('yes')}
                          className="w-full py-3.5 bg-slate-800 hover:bg-purple-900 text-white font-medium text-xs font-mono tracking-widest uppercase rounded-full shadow-sm hover:shadow-md transition-all duration-300 active:scale-95 cursor-pointer"
                        >
                          Yes
                        </button>
                        <button
                          id="final-no-button"
                          onClick={() => handleFinalChoice('no')}
                          className="w-full py-3.5 bg-white hover:bg-slate-100 text-slate-600 hover:text-slate-800 border border-slate-200 font-medium text-xs font-mono tracking-widest uppercase rounded-full shadow-2xs hover:shadow-xs transition-all duration-300 active:scale-95 cursor-pointer"
                        >
                          No
                        </button>
                      </div>
                    ) : (
                      <div ref={finalChoiceRef} className="w-full">
                        <AnimatePresence mode="wait">
                          {finalChoice === 'yes' && (
                            <motion.div
                              id="yes-choice-display"
                              initial={{ opacity: 0, y: 15 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ duration: 1 }}
                              className="flex flex-col items-center gap-4 text-center"
                            >
                              <div className="w-10 h-10 rounded-full bg-purple-50 flex items-center justify-center border border-purple-100">
                                <HeartHandshake className="w-5 h-5 text-purple-500" />
                              </div>
                              <div className="space-y-4 max-w-sm text-slate-600 text-sm md:text-base leading-relaxed pt-2">
                                <p className="font-medium text-slate-800">
                                  Thank you for giving my words a chance.
                                </p>
                                <p>Take care of yourself.</p>
                                <p className="text-purple-600/90 font-medium font-serif italic text-lg">
                                  I truly wish you the best.
                                </p>
                              </div>
                            </motion.div>
                          )}

                          {finalChoice === 'no' && (
                            <motion.div
                              id="no-choice-display"
                              initial={{ opacity: 0, y: 15 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ duration: 1 }}
                              className="flex flex-col items-center gap-4 text-center"
                            >
                              <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center border border-blue-100">
                                <CheckCircle2 className="w-5 h-5 text-blue-500" />
                              </div>
                              <div className="space-y-4 max-w-sm text-slate-600 text-sm md:text-base leading-relaxed pt-2">
                                <p>Thank you for taking the time to open this website.</p>
                                <p className="font-medium text-slate-800">
                                  Even if nothing changes,
                                </p>
                                <p>I respect your decision completely.</p>
                                <p className="font-serif italic text-lg text-slate-500 pt-1">
                                  Goodbye.
                                </p>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    )}

                    <div className="mt-12 pt-6 border-t border-slate-100/80 w-full flex justify-center">
                      <button
                        onClick={scrollToTop}
                        className="px-6 py-2.5 rounded-full glass-card hover:bg-white/60 active:scale-95 transition-all duration-300 shadow-xs border border-white/40 cursor-pointer text-slate-600 hover:text-purple-700 flex items-center gap-2 text-xs font-mono tracking-wider hover:shadow-md hover:scale-[1.02] hover:border-purple-200 hover:shadow-purple-200/40"
                      >
                        <span>Back to Top ↑</span>
                        <ChevronUp className="w-3.5 h-3.5 animate-bounce text-purple-500" />
                      </button>
                    </div>
                  </div>
                </SectionContainer>
              </div>

            </div>
          )}

          {/* ================= FOOTER ================= */}
          <footer className="w-full py-16 text-center z-10" id="page-footer">
            <div className="w-8 h-[1px] bg-slate-300 mx-auto mb-6" />
            <p className="font-mono text-xs text-slate-400 tracking-widest uppercase">
              Take care.
            </p>
          </footer>

        </div>
      )}
    </div>
  );
}
