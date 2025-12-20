import { client } from "~/lib/auth"
import { redirect } from 'next/navigation'
import { Agent } from "@atproto/api"
import { did } from "~/lib/profile"


export async function GET(request: Request){
const url = new URL(request.url);

		// Client metatdata
    if (url.pathname === '/client-metatdata.json')
      return Response.json(client.clientMetadata)
      
    // JWKS  
		if (url.pathname === '/jwks.json')
      return Response.json(client.jwks)    
   
   // Login
   if (url.pathname === '/login') {  
   
   		let redirectPath: string | null = null
   		
  		const searchParams = request.nextUrl.searchParams
  		const handle = searchParams.get('handle')
      const state = '987161514';

	try {
    		// Revoke any pending authentication requests if the connection is closed (optional)
    		const ac = new AbortController()
    		// request.on('close', () => ac.abort())

    		const redir = await client.authorize(handle, {
					signal: ac.signal,
					state,
					// Only supported if OAuth server is openid-compliant
					ui_locales: 'fr-CA fr en',
				})
				redirectPath = redir.href
			} 
			catch (err) {
				return Response.json({error: err})   
			}
			
			finally {
				if (redirectPath)
            redirect(redirectPath)
			}
		}

   	// Callback
   	if (url.pathname === '/callback') {
   	
   		try { 		
	
    		const params = new URLSearchParams(req.url.split('?')[1])
    		const { session, state } = await client.callback(params)

    		// Process successful authentication here
    		console.log('authorize() was called with state:', state)

    		console.log('User authenticated as:', session.did)

    		const agent = new Agent(session)

				// Make Authenticated API calls
				const profile = await agent.getProfile({ actor: agent.did })
				console.log('Bsky profile:', profile.data)

				Response.json({ ok: true })
			} 
			catch (err) {
					return Response.json({error: err})  
			}
   	 
   	 }
	   
   // Catchall redirect to home page
   	else
   		 redirect("/")
  }

async function worker() {
  const userDid = 'did:plc:123'

  const oauthSession = await client.restore(userDid)

  // Note: If the current access_token is expired, the session will automatically
  // (and transparently) refresh it. The new token set will be saved though
  // the client's session store.

  const agent = new Agent(oauthSession)

  // Make Authenticated API calls
  const profile = await agent.getProfile({ actor: agent.did })
  console.log('Bsky profile:', profile.data)
}
