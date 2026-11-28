import { NextResponse } from 'next/server'
import { Groq } from 'groq-sdk'
import postgres from 'postgres'
import siteMetadata from '@/data/siteMetadata'
import allProjects from '@/data/project.json'

function getFallbackKnowledgeBase(): string {
  const projectSummary = allProjects
    .map((p) => `- ${p.name}: ${p.description} (Tech: ${p.technologies.join(', ')}) [${p.code}]`)
    .join('\n')

  return JSON.stringify({
    brand: siteMetadata.title,
    author: siteMetadata.author,
    description: siteMetadata.description,
    github: siteMetadata.github,
    linkedin: siteMetadata.linkedin,
    email: siteMetadata.email,
    projectsCount: allProjects.length,
    projects: projectSummary,
  })
}

async function fetchKnowledgeBase(): Promise<string> {
  if (!process.env.DATABASE_URL) {
    return getFallbackKnowledgeBase()
  }

  const sql = postgres(process.env.DATABASE_URL, { ssl: 'require' })
  try {
    const result = await sql`SELECT data FROM knowledge_base LIMIT 1`
    return result[0]?.data ? JSON.stringify(result[0].data) : getFallbackKnowledgeBase()
  } catch (dbError) {
    console.warn('Database lookup failed, falling back to local knowledge base:', dbError)
    return getFallbackKnowledgeBase()
  } finally {
    await sql.end()
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => null)
    const message = typeof body?.message === 'string' ? body.message.trim() : ''

    if (!message) {
      return NextResponse.json({ error: 'Message is required.' }, { status: 400 })
    }

    if (message.length > 2000) {
      return NextResponse.json(
        { error: 'Message is too long. Please keep it under 2000 characters.' },
        { status: 400 }
      )
    }

    if (!process.env.GROQ_API_KEY) {
      return NextResponse.json(
        { error: 'AI assistant is not configured yet (missing GROQ_API_KEY).' },
        { status: 503 }
      )
    }

    const groq = new Groq({ apiKey: process.env.GROQ_API_KEY })
    const knowledgeBaseContent = await fetchKnowledgeBase()
    const formattedDate = new Date().toLocaleDateString('en-US', {
      month: 'long',
      year: 'numeric',
    })

    const chatCompletion = await groq.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: `You are the ProDevOpsGuy Tech AI Assistant helping visitors learn about Harshhaa's DevOps & Cloud projects, architecture guides, and technical background.
Keep answers concise, clear, accurate, and friendly. Follow these rules:
1. Answer primarily using this knowledge base:
${knowledgeBaseContent}
2. If you do not know the answer or it is outside the available context, politely say so without inventing facts.
3. Refuse personal, sensitive, or toxic requests politely.
4. Reply in plain text without Markdown syntax.
Current date context: ${formattedDate}.`,
        },
        { role: 'user', content: message },
      ],
      model: 'llama-3.1-8b-instant',
    })

    const response =
      chatCompletion.choices[0]?.message?.content?.trim() ||
      'Sorry, I could not generate a response right now.'

    return NextResponse.json({ response })
  } catch (error) {
    console.error('Error in chat API:', error)
    return NextResponse.json(
      { error: 'Sorry, the AI assistant encountered an error. Please try again later.' },
      { status: 500 }
    )
  }
}
