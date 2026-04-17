const posts = [
	{ id: 1, title: 'Getting Started with Next.js' },
	{ id: 2, title: 'Building a Blog API Route' },
	{ id: 3, title: 'Fetching Data in the App Router' },
]

export async function GET() {
	return Response.json(posts)
}
