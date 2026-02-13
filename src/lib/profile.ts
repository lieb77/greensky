import { cache } from "react";
import type { DID } from "~/types";

export const did: DID = "did:plc:rb5gn4rk5nlx7wutnskfqzk3";

export const getPdsUrl = cache(async (didParam: DID): Promise<string | undefined> => {
  const url = "https://plc.directory";
  const response = await fetch(`${url}/${didParam}`);
  const plc = (await response.json()) as {
    service?: Array<{ type: string; serviceEndpoint?: string }>;
  };
  return plc.service?.find((s) => s.type === "AtprotoPersonalDataServer")
    ?.serviceEndpoint;
});