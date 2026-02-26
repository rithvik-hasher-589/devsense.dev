'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Github, Terminal, Copy, Check, ExternalLink } from 'lucide-react'

export default function GetStarted() {
  const [copiedCommand, setCopiedCommand] = useState<string | null>(null)

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text)
    setCopiedCommand(id)
    setTimeout(() => setCopiedCommand(null), 2000)
  }

  const commands = [
    { id: 'install', cmd: 'npm install -g devsense' },
    { id: 'init', cmd: 'devsense init' },
    { id: 'key', cmd: 'GEMINI_API_KEY=your_key_here' },
    { id: 'update', cmd: 'npm update -g devsense' },
  ]

  const coreCommands = [
    { cmd: 'devsense summary', desc: 'analyze project stack' },
    { cmd: 'devsense ask', desc: 'ask questions about repo' },
    { cmd: 'devsense chat', desc: 'interactive AI session' },
    { cmd: 'devsense explain <file>', desc: 'explain a file' },
    { cmd: 'devsense map', desc: 'show project structure' },
    { cmd: 'devsense doctor', desc: 'run diagnostics' },
  ]

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border/40 backdrop-blur-md bg-background/80">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <a href="/" className="flex items-center gap-2 font-bold text-xl hover:opacity-80 transition">
            <Terminal className="w-6 h-6 text-white" />
            <span>DevSense</span>
          </a>
          <Button variant="outline" size="sm" asChild>
            <a href="https://github.com/rithvik-hasher-589/devsense.io" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
              <Github className="w-4 h-4" />
              GitHub
            </a>
          </Button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto space-y-16">
          {/* Header */}
          <div className="space-y-4 text-center">
            <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-400 to-blue-300 bg-clip-text text-transparent">
              Get Started with DevSense
            </h1>
            <p className="text-lg text-muted-foreground">
              Install in seconds. Understand any codebase.
            </p>
          </div>

          {/* Section 1 - Install */}
          <Section 
            title="1. Install"
            command="npm install -g devsense"
            commandId="install"
            copiedCommand={copiedCommand}
            onCopy={copyToClipboard}
          >
            <p className="text-sm text-muted-foreground">
              Requires Node.js 18+
            </p>
          </Section>

          {/* Section 2 - Initialize */}
          <Section
            title="2. Initialize"
            command="devsense init"
            commandId="init"
            copiedCommand={copiedCommand}
            onCopy={copyToClipboard}
          >
            <p className="text-sm text-muted-foreground mb-4">
              Run DevSense inside any project.
            </p>
            <div className="bg-card border border-border/50 rounded-lg p-4 text-sm font-mono text-muted-foreground">
              <div>.devsense/</div>
              <div className="ml-4">config.json</div>
              <div className="ml-4">.env</div>
            </div>
          </Section>

          {/* Section 3 - Add AI Key */}
          <Section
            title="3. Add AI Key"
            command="GEMINI_API_KEY=your_key_here"
            commandId="key"
            copiedCommand={copiedCommand}
            onCopy={copyToClipboard}
          >
            <p className="text-sm text-muted-foreground mb-4">
              DevSense uses your own Gemini API key.
            </p>
            <Button variant="outline" size="sm" asChild>
              <a 
                href="https://ai.google.dev/gemini-api/docs/api-key" 
                target="_blank" 
                rel="noopener noreferrer"
                className="gap-2"
              >
                Get Gemini API Key
                <ExternalLink className="w-4 h-4" />
              </a>
            </Button>
          </Section>

          {/* Section 4 - First Command */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold">4. First Command</h2>
            <p className="text-muted-foreground">Try these commands:</p>
            <div className="space-y-3">
              {[
                { cmd: 'devsense summary', desc: 'Get project overview' },
                { cmd: 'devsense ask "Explain this project"', desc: 'Ask questions' },
                { cmd: 'devsense chat', desc: 'Start interactive chat' },
              ].map((item, idx) => (
                <div key={idx} className="flex items-center justify-between bg-card border border-border/50 rounded-lg p-4">
                  <code className="text-sm font-mono text-blue-400">{item.cmd}</code>
                  <span className="text-xs text-muted-foreground">{item.desc}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Section 5 - Core Commands */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold">5. Core Commands</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <tbody>
                  {coreCommands.map((item, idx) => (
                    <tr key={idx} className="border-b border-border/50 last:border-b-0">
                      <td className="py-4 pr-6">
                        <code className="font-mono text-blue-400">{item.cmd}</code>
                      </td>
                      <td className="py-4 text-muted-foreground">{item.desc}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Section 6 - Update */}
          <Section
            title="6. Update DevSense"
            command="npm update -g devsense"
            commandId="update"
            copiedCommand={copiedCommand}
            onCopy={copyToClipboard}
          />

          {/* Section 7 - Need Help */}
          <div className="space-y-4 py-12 border-t border-border/50">
            <h2 className="text-2xl font-bold">Need Help?</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Button variant="outline" size="lg" asChild className="w-full justify-center">
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="gap-2">
                  <Github className="w-5 h-5" />
                  View GitHub Repo
                </a>
              </Button>
              <Button variant="outline" size="lg" asChild className="w-full justify-center">
                <a href="https://github.com/issues" target="_blank" rel="noopener noreferrer" className="gap-2">
                  Report Issue
                </a>
              </Button>
              <Button variant="outline" size="lg" asChild className="w-full justify-center">
                <a href="https://github.com/discussions" target="_blank" rel="noopener noreferrer" className="gap-2">
                  Request Feature
                </a>
              </Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

// Reusable Command Section Component
function Section({
  title,
  command,
  commandId,
  copiedCommand,
  onCopy,
  children,
}: {
  title: string
  command: string
  commandId: string
  copiedCommand: string | null
  onCopy: (text: string, id: string) => void
  children?: React.ReactNode
}) {
  const isCopied = copiedCommand === commandId

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">{title}</h2>
      {children && <div>{children}</div>}
      <div className="relative bg-card border border-border/50 rounded-lg overflow-hidden">
        <div className="flex items-center justify-between p-4">
          <code className="text-sm font-mono text-blue-400 flex-1">{command}</code>
          <button
            onClick={() => onCopy(command, commandId)}
            className="ml-4 p-2 rounded-lg hover:bg-border/50 transition text-muted-foreground hover:text-foreground"
            title="Copy to clipboard"
          >
            {isCopied ? (
              <Check className="w-5 h-5 text-green-400" />
            ) : (
              <Copy className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>
    </div>
  )
}
