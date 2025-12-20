import { JoseKey } from '@atproto/jwk-jose'

const keys = await JoseKey.generate()
console.log(JSON.stringify(keys))
