// src/app/page.tsx


export default async function Home() {
    return (
      <div className="grid gap-4">
				<div className="bg-blue-200 place-items-center">         
					<form className="login" action="/login">
						<input type="text" name="handle" placeholder="your-handle.bsky.social" />
						<button type="submit">Sign in with Bluesky</button>
				</form>
			</div>
		</div>
   )
 }

