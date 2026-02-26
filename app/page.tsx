'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Github, Terminal, Zap, Code, MessageSquare, Boxes, FileCode, Users, Heart } from 'lucide-react'

export default function Home() {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden">
      {/* Animated background elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-full blur-3xl opacity-20" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-br from-purple-500/10 to-blue-500/10 rounded-full blur-3xl opacity-20" />
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border/40 backdrop-blur-md bg-background/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-xl">
            <Terminal className="w-6 h-6 text-white" />
            <span>DevSense</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="/get-started" className="text-sm text-muted-foreground hover:text-foreground transition">Get Started</a>
            <a href="#features" className="text-sm text-muted-foreground hover:text-foreground transition">Features</a>
            <a href="#how-it-works" className="text-sm text-muted-foreground hover:text-foreground transition">How it Works</a>
            <a href="#opensource" className="text-sm text-muted-foreground hover:text-foreground transition">Open Source</a>
          </div>
          <Button variant="outline" size="sm" asChild>
            <a href="https://github.com/rithvik-hasher-589/devsense.io" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
              <Github className="w-4 h-4" />
              GitHub
            </a>
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-sm">
              <span className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" />
              <span className="text-blue-300">New: Interactive chat mode</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-balance leading-tight">
              DevSense — Developer Intelligence in Your Terminal
            </h1>
            <p className="text-xl text-muted-foreground text-balance max-w-2xl mx-auto leading-relaxed">
              Understand any codebase instantly using AI. Get repo insights, ask questions about your code, and explore architecture with lightning-fast responses.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Button size="lg" className="bg-white text-black hover:bg-gray-100" asChild>
              <a href="/get-started">Get Started</a>
            </Button>
            <Button size="lg" variant="outline">
              <Github className="w-4 h-4 mr-2" />
              View on GitHub
            </Button>
          </div>

          {/* Terminal Code Block */}
          <div className="mt-12 rounded-lg border border-border/40 bg-black/40 backdrop-blur-sm overflow-hidden">
            <div className="bg-black/60 border-b border-border/40 px-4 py-3 flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <span className="text-xs text-muted-foreground ml-auto font-mono">~/projects/devsense</span>
            </div>
            <div className="p-6 font-mono text-sm space-y-2">
              <div className="text-green-400">$ npm install -g devsense</div>
              <div className="text-muted-foreground">added 245 packages in 12.5s</div>
              <div className="text-green-400 mt-4">$ devsense summary</div>
              <div className="text-muted-foreground">
                <div>→ Analyzing repository structure...</div>
                <div className="mt-2 text-foreground">📊 Project: E-commerce Platform</div>
                <div className="text-muted-foreground">   • Framework: React + Node.js</div>
                <div className="text-muted-foreground">   • Total files: 342</div>
                <div className="text-muted-foreground">   • Dependencies: 48</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Terminal Demo Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold">Interactive Command Examples</h2>
              <p className="text-muted-foreground text-lg">DevSense understands your codebase through intelligent analysis and AI-powered insights.</p>
              <ul className="space-y-3 pt-4">
                <li className="flex items-center gap-3 text-foreground">
                  <Code className="w-5 h-5 text-blue-400" />
                  <span><span className="font-mono text-sm">devsense summary</span> — Quick codebase overview</span>
                </li>
                <li className="flex items-center gap-3 text-foreground">
                  <MessageSquare className="w-5 h-5 text-blue-400" />
                  <span><span className="font-mono text-sm">devsense ask "Explain architecture"</span> — Ask questions</span>
                </li>
                <li className="flex items-center gap-3 text-foreground">
                  <Terminal className="w-5 h-5 text-blue-400" />
                  <span><span className="font-mono text-sm">devsense chat</span> — Interactive mode</span>
                </li>
              </ul>
            </div>
            <div className="rounded-lg border border-border/40 bg-black/40 backdrop-blur-sm overflow-hidden">
              <div className="bg-black/60 border-b border-border/40 px-4 py-3 flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
                <span className="text-xs text-muted-foreground ml-auto font-mono">devsense</span>
              </div>
              <div className="p-6 font-mono text-xs md:text-sm space-y-1 text-muted-foreground">
                <div className="text-green-400">$ devsense ask "How does auth work?"</div>
                <div className="mt-3 text-foreground">
                  <div>The authentication system uses JWT tokens with</div>
                  <div>refresh rotation. User credentials are validated</div>
                  <div>against bcrypt hashes in the database. Sessions</div>
                  <div>are stored in Redis with 24-hour TTL.</div>
                </div>
                <div className="text-green-400 mt-4">$ devsense chat</div>
                <div className="mt-2 text-foreground">→ Chat mode started. Type your questions...</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold">Powerful Features</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Everything you need to understand and work with any codebase
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Boxes,
                title: 'Repo Intelligence',
                description: 'Instant analysis of your repository structure, dependencies, and architecture patterns'
              },
              {
                icon: Zap,
                title: 'AI Code Understanding',
                description: 'Detailed explanations of complex code blocks and their purpose in context'
              },
              {
                icon: MessageSquare,
                title: 'Interactive Chat Mode',
                description: 'Real-time conversation about your code with AI-powered responses'
              },
              {
                icon: Code,
                title: 'Multi-Framework Detection',
                description: 'Automatic detection and analysis of React, Vue, Node.js, Django, and more'
              },
              {
                icon: Terminal,
                title: 'Streaming AI Responses',
                description: 'Real-time response streaming for instant feedback without waiting'
              },
              {
                icon: FileCode,
                title: 'Explain Any File',
                description: 'Detailed walkthroughs of any file with context-aware explanations'
              },
            ].map((feature, idx) => (
              <div
                key={idx}
                className="group p-6 rounded-lg border border-border/40 bg-card/50 hover:bg-card/80 transition-colors hover:border-border/80 space-y-3"
              >
                <feature.icon className="w-8 h-8 text-blue-400" />
                <h3 className="font-semibold text-lg">{feature.title}</h3>
                <p className="text-muted-foreground text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold">How It Works</h2>
            <p className="text-muted-foreground text-lg">Get started in three simple steps</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: 1,
                title: 'Install DevSense',
                description: 'Run npm install -g devsense to get started. Works on macOS, Linux, and Windows.'
              },
              {
                step: 2,
                title: 'Run Inside Any Repo',
                description: 'Navigate to any Git repository and run devsense commands to analyze your codebase.'
              },
              {
                step: 3,
                title: 'Ask Questions',
                description: 'Use natural language to ask questions about your code, architecture, and design patterns.'
              },
            ].map((item, idx) => (
              <div key={idx} className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-blue-500/20 border border-blue-500/40 flex items-center justify-center font-bold text-blue-300">
                    {item.step}
                  </div>
                  <div className="flex-1 h-1 bg-gradient-to-r from-blue-500/40 to-transparent" />
                </div>
                <h3 className="font-semibold text-xl">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Source Section */}
      <section id="opensource" className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="rounded-lg border border-border/40 bg-card/50 p-8 md:p-12 space-y-6">
            <div className="flex items-center gap-3">
              <Github className="w-8 h-8" />
              <h2 className="text-3xl md:text-4xl font-bold">Open Source on GitHub</h2>
            </div>
            <p className="text-muted-foreground text-lg">
              DevSense is built with the community in mind. Join thousands of developers improving AI-powered code analysis.
            </p>
            <div className="bg-black/40 rounded border border-border/40 p-4 space-y-2">
              <div className="text-sm font-mono text-green-400">Recent commits</div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-muted-foreground">
                  <span>✓ feat: Add multi-language support</span>
                  <span className="text-xs">2 hours ago</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>✓ fix: Improve streaming performance</span>
                  <span className="text-xs">5 hours ago</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>✓ docs: Update installation guide</span>
                  <span className="text-xs">1 day ago</span>
                </div>
              </div>
            </div>
            <Button size="lg" variant="outline" asChild>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                <Heart className="w-4 h-4" />
                Star DevSense on GitHub
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Community Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold">Community Powered</h2>
            <p className="text-muted-foreground text-lg">Help shape the future of DevSense</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: 'Report Issues',
                description: 'Found a bug? Report it and help us improve.',
                action: 'Open an Issue'
              },
              {
                title: 'Join Discussions',
                description: 'Discuss features, ideas, and best practices.',
                action: 'Join Discussions'
              },
              {
                title: 'Request Features',
                description: 'Have an idea? Request new features.',
                action: 'Request Feature'
              },
            ].map((item, idx) => (
              <div key={idx} className="rounded-lg border border-border/40 p-6 space-y-4 hover:bg-card/50 transition-colors">
                <h3 className="font-semibold text-lg">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.description}</p>
                <Button variant="outline" size="sm" asChild>
                  <a href="https://github.com" target="_blank" rel="noopener noreferrer">
                    {item.action}
                  </a>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-16 px-4 sm:px-6 lg:px-8 border-t border-border/40">
        <div className="max-w-6xl mx-auto space-y-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2 font-bold text-lg">
                <Terminal className="w-5 h-5" />
                <span>DevSense</span>
              </div>
              <p className="text-muted-foreground text-sm">
                Developer intelligence in your terminal
              </p>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold">Links</h4>
              <ul className="space-y-1 text-sm">
                <li><a href="https://github.com" className="text-muted-foreground hover:text-foreground transition">GitHub</a></li>
                <li><a href="#features" className="text-muted-foreground hover:text-foreground transition">Features</a></li>
                <li><a href="#how-it-works" className="text-muted-foreground hover:text-foreground transition">Docs</a></li>
              </ul>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold">Community</h4>
              <ul className="space-y-1 text-sm">
                <li><a href="https://github.com" className="text-muted-foreground hover:text-foreground transition">Discussions</a></li>
                <li><a href="https://github.com" className="text-muted-foreground hover:text-foreground transition">Issues</a></li>
                <li><a href="https://github.com" className="text-muted-foreground hover:text-foreground transition">Contribute</a></li>
              </ul>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold">Install</h4>
              <div className="bg-black/40 rounded p-3 border border-border/40">
                <code className="text-xs font-mono">npm install -g devsense</code>
              </div>
            </div>
          </div>

          <div className="border-t border-border/40 pt-8 flex flex-col md:flex-row items-center justify-between text-sm text-muted-foreground">
            <p>© 2024 DevSense. MIT License.</p>
            <p>Built by developers, for developers.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
