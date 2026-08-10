This is a sample Next.js application that sends a question to a backend endpoint and prints the response in the UI.

## Backend Target

The UI does not call the Python service directly from the browser. It posts to a local Next.js route at `/api/v1/retrieve`, and that route forwards the request to:

`http://127.0.0.1:8000/api/v1/retrieve`

The sample assumes the upstream endpoint accepts a JSON payload like this:

```json
{
	"question": "What data sources are available?"
}
```

## Getting Started

First, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

Make sure your backend is running on `127.0.0.1:8000` before submitting a question from the page.

## Files

- `src/app/page.tsx`: the question form and response panel.
- `src/app/api/v1/retrieve/route.ts`: the proxy route that forwards the request to the backend.

## Notes

If the backend is not available, the UI shows the upstream connection error so you can diagnose the integration quickly.

If your backend expects a different payload or authentication headers, update `src/app/api/v1/retrieve/route.ts` accordingly.
