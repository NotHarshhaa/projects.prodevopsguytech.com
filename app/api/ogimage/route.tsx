import { ImageResponse } from '@vercel/og'
import { NextRequest } from 'next/server'

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const title = searchParams.get('title') || 'DevOps & Cloud Projects Showcase'

  return new ImageResponse(
    (
      <div
        style={{
          display: 'flex',
          height: '100%',
          width: '100%',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#f6f3f1',
          padding: '64px',
          border: '12px solid #cecac8',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
          }}
        >
          <div
            style={{
              display: 'flex',
              padding: '8px 20px',
              borderRadius: '9999px',
              backgroundColor: '#2b59d1',
              color: '#f6f3f1',
              fontSize: 22,
              fontWeight: 600,
              letterSpacing: '0.04em',
            }}
          >
            PRODEVOPSGUY TECH
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            fontSize: 56,
            lineHeight: 1.2,
            letterSpacing: '-0.02em',
            fontWeight: 400,
            color: '#242424',
          }}
        >
          {title}
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '2px solid #cecac8',
            paddingTop: '24px',
            fontSize: 22,
            color: '#4e4d4d',
          }}
        >
          <span>projects.prodevopsguytech.com</span>
          <span style={{ color: '#2b59d1' }}>Cloud • Kubernetes • Terraform • CI/CD</span>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  )
}
