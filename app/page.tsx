'use client';
import Link from 'next/link'
import { ArrowRight, Shield, TrendingUp, Users, Zap, Target, Award, BookOpen, Code, BarChart3, CheckCircle2, Sparkles } from 'lucide-react'
import { motion } from 'framer-motion'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-primary-black">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-accent-crimson/20 via-accent-neonBlue/10 to-transparent" />
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 20% 30%, rgba(220, 38, 38, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 70%, rgba(59, 130, 246, 0.1) 0%, transparent 50%)',
        }} />
        
        <nav className="relative z-10 container mx-auto px-6 py-6">
          <div className="flex justify-between items-center">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center space-x-3"
            >
              <div className="w-12 h-12 bg-red-gradient rounded-xl flex items-center justify-center shadow-lg shadow-accent-crimson/50">
                <span className="text-2xl font-bold">S</span>
              </div>
              <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-neutral-offWhite to-neutral-lightGray">SkillFi</span>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex space-x-4"
            >
              <Link href="/auth/login" className="btn-secondary px-6 py-2.5">
                Sign In
              </Link>
              <Link href="/auth/register" className="btn-primary px-6 py-2.5 shadow-lg shadow-accent-crimson/30">
                Get Started
              </Link>
            </motion.div>
          </div>
        </nav>

        <div className="relative z-10 container mx-auto px-6 py-20 md:py-32">
          <div className="max-w-5xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center space-x-2 px-4 py-2 bg-accent-crimson/10 border border-accent-crimson/30 rounded-full mb-8">
                <Sparkles size={16} className="text-accent-crimson" />
                <span className="text-sm font-medium text-accent-crimson">Built for the Next Generation</span>
              </div>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8 leading-tight"
            >
              Where Employability Is{' '}
              <span className="relative inline-block">
                <span className="text-accent-crimson relative z-10">Earned</span>
                <span className="absolute -inset-1 bg-accent-crimson/20 blur-xl" />
              </span>
              ,
              <br />
              <span className="text-neutral-lightGray">Not Claimed.</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl md:text-2xl text-neutral-lightGray mb-10 max-w-3xl mx-auto leading-relaxed"
            >
              Replace resumes and CGPA with <span className="text-accent-crimson font-semibold">time-based, college-verified</span> employability signals 
              that recruiters can trust. Build your career through <span className="text-accent-neonBlue font-semibold">consistency, not credentials</span>.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
            >
              <Link href="/auth/register" className="btn-primary inline-flex items-center justify-center text-lg px-8 py-4 shadow-xl shadow-accent-crimson/40 hover:shadow-2xl hover:shadow-accent-crimson/50 transition-shadow">
                Start Building Your Profile
                <ArrowRight className="ml-2" size={20} />
              </Link>
              <Link href="#how-it-works" className="btn-secondary inline-flex items-center justify-center text-lg px-8 py-4 hover:border-accent-neonBlue/50">
                See How It Works
              </Link>
            </motion.div>

            {/* Stats */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="grid grid-cols-3 gap-8 max-w-2xl mx-auto pt-8 border-t border-neutral-mediumGray/20"
            >
              <div>
                <div className="text-3xl md:text-4xl font-bold text-accent-crimson mb-1">100%</div>
                <div className="text-sm text-neutral-mediumGray">Verified Talent</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold text-accent-neonBlue mb-1">Real-Time</div>
                <div className="text-sm text-neutral-mediumGray">Employability</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold text-status-high mb-1">Ethical</div>
                <div className="text-sm text-neutral-mediumGray">Design</div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Features Overview */}
      <div className="container mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Why SkillFi Changes Everything</h2>
            <p className="text-neutral-lightGray text-lg md:text-xl max-w-3xl mx-auto">
              A complete reimagining of how students build careers and how recruiters find talent.
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              icon: <Target className="text-accent-crimson" size={28} />,
              title: 'Efficiency-Based Learning',
              description: 'Earn credits based on code efficiency, not just completion. AI analyzes time/space complexity to reward quality.',
              color: 'crimson'
            },
            {
              icon: <TrendingUp className="text-accent-neonBlue" size={28} />,
              title: 'Progressive Unlocking',
              description: '75% credit threshold unlocks next level. Master fundamentals before advancing—no skipping ahead.',
              color: 'neonBlue'
            },
            {
              icon: <Shield className="text-status-high" size={28} />,
              title: 'College-Verified Pools',
              description: 'Placement cells verify students and create trusted talent pools. Recruiters see only authenticated candidates.',
              color: 'high'
            },
            {
              icon: <Zap className="text-accent-electricPurple" size={28} />,
              title: 'Real-Time Employability',
              description: 'Dynamic score based on consistency (25%), learning velocity (20%), execution quality (20%), and code efficiency (20%).',
              color: 'electricPurple'
            },
            {
              icon: <Code className="text-accent-crimson" size={28} />,
              title: 'Battle Rooms & Peer Learning',
              description: 'Competitive coding environments with leaderboards. Learn together, compete fairly, grow consistently.',
              color: 'crimson'
            },
            {
              icon: <BarChart3 className="text-accent-neonBlue" size={28} />,
              title: 'Comprehensive Analytics',
              description: 'Track every metric—weekly credits, skill gaps, execution quality, time-based performance trends.',
              color: 'neonBlue'
            }
          ].map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="metric-card group hover:border-accent-crimson/50 hover:shadow-lg hover:shadow-accent-crimson/20 transition-all duration-300"
            >
              <div className={`w-14 h-14 bg-accent-${feature.color}/20 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-neutral-lightGray leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Core Values Section */}
      <div className="bg-neutral-darkGray py-24">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-4">Built on Trust, Not Gimmicks</h2>
              <p className="text-neutral-lightGray text-lg md:text-xl max-w-3xl mx-auto">
                SkillFi is designed to be ethical, fair, and focused on long-term career impact.
              </p>
            </motion.div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                icon: <TrendingUp className="text-accent-crimson" size={32} />,
                title: 'Employability Compounds',
                description: 'Build career signals over time through consistency, learning velocity, and execution quality—not one-time tests or cramming sessions.',
                points: ['Weekly credit system', 'Gradual skill mastery', 'Long-term growth focus']
              },
              {
                icon: <Shield className="text-accent-neonBlue" size={32} />,
                title: 'College-Verified Trust',
                description: 'Placement cells act as verification anchors, creating trusted talent pools that recruiters can rely on without question.',
                points: ['Institutional verification', 'Controlled access', 'Quality assurance']
              },
              {
                icon: <Award className="text-status-high" size={32} />,
                title: 'Ethical Retention',
                description: 'Weekly credits and gradual visibility decay—no forced daily streaks, hard bans, or psychologically manipulative mechanics.',
                points: ['Flexible learning pace', 'Sustainable habits', 'Student-first design']
              }
            ].map((value, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className="bg-primary-black border border-neutral-mediumGray/20 rounded-xl p-8 hover:border-accent-crimson/40 transition-all"
              >
                <div className="w-16 h-16 bg-accent-crimson/10 rounded-xl flex items-center justify-center mb-6">
                  {value.icon}
                </div>
                <h3 className="text-2xl font-semibold mb-4">{value.title}</h3>
                <p className="text-neutral-lightGray mb-6 leading-relaxed">
                  {value.description}
                </p>
                <ul className="space-y-2">
                  {value.points.map((point, i) => (
                    <li key={i} className="flex items-center space-x-2 text-neutral-mediumGray">
                      <CheckCircle2 size={16} className="text-status-high flex-shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Core Values Section */}
      <div className="container mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Built on Trust, Not Gimmicks</h2>
          <p className="text-neutral-lightGray text-lg max-w-2xl mx-auto">
            SkillFi is designed to be ethical, fair, and focused on long-term career impact.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="metric-card">
            <div className="w-12 h-12 bg-accent-crimson/20 rounded-lg flex items-center justify-center mb-4">
              <TrendingUp className="text-accent-crimson" size={24} />
            </div>
            <h3 className="text-2xl font-semibold mb-3">Employability Compounds</h3>
            <p className="text-neutral-lightGray">
              Build career signals over time through consistency, learning velocity, and execution quality—not one-time tests.
            </p>
          </div>

          <div className="metric-card">
            <div className="w-12 h-12 bg-accent-crimson/20 rounded-lg flex items-center justify-center mb-4">
              <Shield className="text-accent-crimson" size={24} />
            </div>
            <h3 className="text-2xl font-semibold mb-3">College-Verified Trust</h3>
            <p className="text-neutral-lightGray">
              Placement cells act as verification anchors, creating trusted talent pools that recruiters can rely on.
            </p>
          </div>

          <div className="metric-card">
            <div className="w-12 h-12 bg-accent-crimson/20 rounded-lg flex items-center justify-center mb-4">
              <Users className="text-accent-crimson" size={24} />
            </div>
            <h3 className="text-2xl font-semibold mb-3">Ethical Retention</h3>
            <p className="text-neutral-lightGray">
              Weekly credits and gradual visibility decay—no forced daily streaks, hard bans, or addictive mechanics.
            </p>
          </div>
        </div>
      </div>

      {/* How It Works */}
      <div id="how-it-works" className="container mx-auto px-6 py-24">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Three Roles, One Ecosystem</h2>
            <p className="text-neutral-lightGray text-lg md:text-xl max-w-3xl mx-auto">
              Designed for students, colleges, and recruiters to work together seamlessly in a trust-first environment.
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {[
            {
              number: '01',
              title: 'Students',
              icon: <BookOpen size={32} />,
              description: 'Build employability through weekly credits earned from technical tasks, aptitude tests, interview simulations, and peer learning in battle rooms.',
              features: [
                'Track real-time employability score',
                'Maintain recruiter visibility',
                'Join verified talent pools',
                'Showcase consistency over time',
                'Progressive skill unlocking',
                'AI-powered code analysis'
              ],
              color: 'crimson'
            },
            {
              number: '02',
              title: 'Placement Cells',
              icon: <Shield size={32} />,
              description: 'Act as trust anchors by verifying students, creating controlled talent pools, and maintaining institutional quality standards.',
              features: [
                'Verify student credentials',
                'Create managed talent pools',
                'Monitor college-wide analytics',
                'Control access and standards',
                'Track placement metrics',
                'Facilitate recruiter connections'
              ],
              color: 'neonBlue'
            },
            {
              number: '03',
              title: 'Recruiters',
              icon: <Users size={32} />,
              description: 'Access verified talent pools with employability signals—consistency, learning velocity, and execution quality—instead of traditional resumes.',
              features: [
                'View only verified candidates',
                'See real employability metrics',
                'Create role-specific requirements',
                'Filter by skills and consistency',
                'Reduce hiring risk significantly',
                'Access college-verified pools'
              ],
              color: 'electricPurple'
            }
          ].map((role, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              className="relative"
            >
              <div className="card hover:border-accent-crimson/50 hover:shadow-xl hover:shadow-accent-crimson/10 transition-all duration-300 h-full">
                <div className="flex items-center justify-between mb-6">
                  <div className={`text-accent-${role.color} text-6xl font-bold opacity-20`}>{role.number}</div>
                  <div className={`w-16 h-16 bg-accent-${role.color}/20 rounded-xl flex items-center justify-center text-accent-${role.color}`}>
                    {role.icon}
                  </div>
                </div>
                
                <h3 className="text-2xl font-semibold mb-4">{role.title}</h3>
                <p className="text-neutral-lightGray mb-6 leading-relaxed">
                  {role.description}
                </p>
                
                <ul className="space-y-3">
                  {role.features.map((feature, i) => (
                    <li key={i} className="flex items-start space-x-3 text-neutral-mediumGray">
                      <CheckCircle2 size={18} className={`text-accent-${role.color} flex-shrink-0 mt-0.5`} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* How Credits Work */}
      <div className="bg-neutral-darkGray py-24">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-4">How Employability Credits Work</h2>
              <p className="text-neutral-lightGray text-lg md:text-xl">
                Your employability score is calculated from multiple factors—not just completing tasks.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  metric: '25%',
                  title: 'Consistency',
                  description: 'Weekly engagement and regular learning patterns. Showing up matters.',
                  icon: <TrendingUp size={24} />
                },
                {
                  metric: '20%',
                  title: 'Learning Velocity',
                  description: 'How quickly you master new concepts and progress through levels.',
                  icon: <Zap size={24} />
                },
                {
                  metric: '20%',
                  title: 'Execution Quality',
                  description: 'Test pass rates, accuracy, and correctness of your solutions.',
                  icon: <Target size={24} />
                },
                {
                  metric: '20%',
                  title: 'Code Efficiency',
                  description: 'Time/space complexity analysis. AI evaluates algorithmic quality.',
                  icon: <Code size={24} />
                },
                {
                  metric: '15%',
                  title: 'Weekly Credits',
                  description: 'Volume of tasks completed while maintaining quality standards.',
                  icon: <Award size={24} />
                },
                {
                  metric: '100%',
                  title: 'Verified Signal',
                  description: 'All metrics college-verified and recruiter-trusted. No gaming the system.',
                  icon: <Shield size={24} />
                }
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="bg-primary-black border border-neutral-mediumGray/20 rounded-xl p-6 hover:border-accent-crimson/40 transition-all"
                >
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-accent-crimson/20 rounded-lg flex items-center justify-center text-accent-crimson flex-shrink-0">
                      {item.icon}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-baseline space-x-3 mb-2">
                        <span className="text-3xl font-bold text-accent-crimson">{item.metric}</span>
                        <h4 className="text-xl font-semibold">{item.title}</h4>
                      </div>
                      <p className="text-neutral-mediumGray">{item.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="container mx-auto px-6 py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden bg-red-gradient rounded-2xl p-12 md:p-16 text-center"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-accent-crimson/20 to-transparent" />
          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Transform Your Future?</h2>
            <p className="text-xl md:text-2xl text-neutral-lightGray mb-10 max-w-3xl mx-auto leading-relaxed">
              Join the platform where employability is measured through <span className="text-white font-semibold">consistency</span> and 
              verified by <span className="text-white font-semibold">institutions</span>.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/auth/register" className="btn-primary bg-white text-accent-crimson hover:bg-neutral-offWhite inline-flex items-center text-lg px-8 py-4 shadow-xl">
                Create Your Account
                <ArrowRight className="ml-2" size={20} />
              </Link>
              <Link href="/auth/login" className="btn-secondary border-white text-white hover:bg-white/10 inline-flex items-center text-lg px-8 py-4">
                Sign In
              </Link>
            </div>

            <div className="mt-12 pt-8 border-t border-white/20">
              <p className="text-sm text-neutral-lightGray mb-4">Trusted by placement cells and students nationwide</p>
              <div className="flex flex-wrap justify-center gap-8 items-center opacity-60">
                {['DTU', 'NSUT', 'IIIT', 'NIT', 'IIT'].map((college, idx) => (
                  <div key={idx} className="text-white font-semibold text-lg">{college}</div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Footer */}
      <footer className="border-t border-neutral-mediumGray/20 py-12 bg-neutral-darkGray">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-red-gradient rounded-xl flex items-center justify-center shadow-lg">
                  <span className="text-2xl font-bold">S</span>
                </div>
                <span className="text-2xl font-bold">SkillFi</span>
              </div>
              <p className="text-neutral-mediumGray max-w-md">
                Where Employability Is Earned, Not Claimed. Building the future of trust-based hiring through college-verified employability signals.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Platform</h4>
              <ul className="space-y-2 text-neutral-mediumGray">
                <li><Link href="#how-it-works" className="hover:text-accent-crimson transition-colors">How It Works</Link></li>
                <li><Link href="/auth/register" className="hover:text-accent-crimson transition-colors">For Students</Link></li>
                <li><Link href="/auth/register" className="hover:text-accent-crimson transition-colors">For Colleges</Link></li>
                <li><Link href="/auth/register" className="hover:text-accent-crimson transition-colors">For Recruiters</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Resources</h4>
              <ul className="space-y-2 text-neutral-mediumGray">
                <li><Link href="#" className="hover:text-accent-crimson transition-colors">Documentation</Link></li>
                <li><Link href="#" className="hover:text-accent-crimson transition-colors">API Reference</Link></li>
                <li><Link href="#" className="hover:text-accent-crimson transition-colors">Support</Link></li>
                <li><Link href="#" className="hover:text-accent-crimson transition-colors">Privacy Policy</Link></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-neutral-mediumGray/20 flex flex-col md:flex-row justify-between items-center">
            <p className="text-neutral-mediumGray text-sm">
              © 2025 SkillFi. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-neutral-mediumGray hover:text-accent-crimson transition-colors">Twitter</a>
              <a href="#" className="text-neutral-mediumGray hover:text-accent-crimson transition-colors">LinkedIn</a>
              <a href="#" className="text-neutral-mediumGray hover:text-accent-crimson transition-colors">GitHub</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
