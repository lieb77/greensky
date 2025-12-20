//src/app/page.tsx

export default async function Home() {
    return (
      <div className="flex-grow place-items-center bg-gray-100 mt-0">
      
					<form className="login" action="/login">
						<input type="text" name="handle" placeholder="your-handle.bsky.social" />
						<button type="submit">Sign in with Bluesky</button>
				</form>
		</div>
   )
 }
