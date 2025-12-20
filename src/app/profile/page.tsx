// src/app/auth/page.tsx
import { agent } from "~/lib/api"
import Link from 'next/link'

// Login and retreive DID
await agent.login({ identifier: process.env.HANDLE, password: process.env.PASS})
const did = agent.session.did

// Get followers
const followers = await agent.getFollowers({actor: did, limit: 100})
const people = followers.data.followers

// Get following
const follows = await agent.getFollows({actor: did, limit: 100})
const folks = follows.data.follows

export default async function Profile() {
    return (
				<div className="grid gap-4">
					<div className="grid grid-cols-2 gap-4 bg-gray-200 p-4">
						<div className="bg-gray-300 p-2">    
							 <h1>Followers</h1>
									{people.map(person => 
										<div key={person.did} className='warpme'>
											<div className="flex flex-row items-center">        
												<img
														src={person.avatar}
														alt={person.handle}
														className="h-12 w-12 rounded-full"
													/>
													<div className="ml-4">
														<p className="text-lg font-medium">{person.displayName}</p>
														<p>@{person.handle}</p>
														<p>{person.description}</p>
													</div>
												</div>
											</div> 
									)}
							</div>
							
							<div className="bg-gray-300 p-2">    
							 <h1>Following</h1>
									{folks.map(person => 
										<div key={person.did} className='warpme'>
											<div className="flex flex-row items-center">        
												<img
														src={person.avatar}
														alt={person.handle}
														className="h-12 w-12 rounded-full"
													/>
													<div className="ml-4">
														<p className="text-lg font-medium">{person.displayName}</p>
														<p>@{person.handle}</p>
														<p>{person.description}</p>
													</div>
												</div>
											</div> 
									)}
							</div>
					</div>			
			</div>						     
  );
}
