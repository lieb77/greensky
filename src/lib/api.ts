// src/lib/api.ts
import {AtpAgent } from "@atproto/api";

export const agent = new AtpAgent({
  // This is the PDS URL
     service: 'https://bsky.social',
 //   service: "https://banjo.paullieberman.org",
});

export const nagent = new AtpAgent({
  // This is the AppView URL
  service: "https://public.api.bsky.app",
});


export function getBlobUrl(did: string, cid: string): string {
  return "https://bsky.social/xrpc/com.atproto.sync.getBlob?did=" + did + "&cid=" + cid
}


// https://banjo.paullieberman.org/xrpc/com.atproto.sync.getBlob?did=did:plc:ntnmdg6fuvogzr6khf7agoqf&cid=bafkreihyk2jvjov2hn2l4a26qmlwh7bvhc7sk77ogcbkxegltuu4lcs6de
