import Image from "next/image";
import { redirect } from "next/navigation";
import { getAuthenticatedAgent } from "~/lib/session";

export const dynamic = "force-dynamic";

export default async function Profile() {
  const agent = await getAuthenticatedAgent();
  if (!agent) redirect("/");

  const did = agent.session?.did;
  if (!did) redirect("/");

  const followers = await agent.getFollowers({ actor: did, limit: 100 });
  const people = followers.data.followers;

  const follows = await agent.getFollows({ actor: did, limit: 100 });
  const folks = follows.data.follows;
    return (
				<div className="grid gap-4">
					<div className="grid grid-cols-2 gap-4 bg-gray-200 p-4">
						<div className="bg-gray-300 p-2">    
							 <h1>Followers</h1>
									{people.map(person => 
										<div key={person.did} className='warpme'>
											<div className="flex flex-row items-center">        
												{person.avatar && (
													<Image
														src={person.avatar}
														alt={person.handle}
														width={48}
														height={48}
														className="h-12 w-12 rounded-full"
													/>
												)}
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
												{person.avatar && (
													<Image
														src={person.avatar}
														alt={person.handle}
														width={48}
														height={48}
														className="h-12 w-12 rounded-full"
													/>
												)}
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
