// components/Header.tsx
import { nagent } from "~/lib/api"
import { did } from "~/lib/profile";

// Get public profile
const { data }  = await nagent.getProfile({ actor: did});


export default function Profile() {
  return (
  		<div className="grid gap-4 bg-gray-100">
			  <div className="p-4 place-items-center">
			    <img className="banner" alt="Banner" src={data.banner} />
					<div className="w-full max-w-lg">
					<div className="flex flex-row items-center">
					<img
							src={data.avatar}
							alt={data.handle}
							className="h-12 w-12 rounded-full"
						/>
						<div className="ml-4 p-4 ">
							<p className="text-lg font-large">{data.displayName} @{data.handle}</p>
							<p>{data.description}</p>
						</div>
					</div>

				</div>
			</div>
    </div>
  );
}
