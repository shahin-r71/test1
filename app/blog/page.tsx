
import { headers } from 'next/headers'

type BlogPost = {
  id: number
  title: string
}

export default async function Page() {
  const requestHeaders = await headers()
  const protocol = requestHeaders.get('x-forwarded-proto') ?? 'http'
  const host = requestHeaders.get('x-forwarded-host') ?? requestHeaders.get('host')

  if (!host) {
    throw new Error('Unable to determine request host')
  }

  const response = await fetch(`${protocol}://${host}/api/blog`, {
    cache: 'no-store',
  })
  const posts = (await response.json()) as BlogPost[]

  return (
    <ul>
      {posts.map((post) => (
        <li key={post.id}>{post.title}</li>
      ))}
    </ul>
  )
}