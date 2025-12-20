// src/lib/profile.ts
import { cache } from "react";

	// const did = 'did:plc:ntnmdg6fuvogzr6khf7agoqf'
export const did = 'did:plc:rb5gn4rk5nlx7wutnskfqzk3'


export const getPdsUrl = cache(async (did: DID) => {
	const url = "https://plc.directory"
  const response =  await fetch(`${url}/${did}`)
	const plc = await response.json();
	const pds = plc.service.find((s) => s.type === "AtprotoPersonalDataServer")?.serviceEndpoint
  return pds
});