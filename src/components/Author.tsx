// /componets/Author.tsx

export function Author({data}){
  return(
    <div key={data.did} >
      <h3>{data.displayName}</h3>
      <img
        src={data.avatar}
        alt={data.handle}
        className="h-12 w-12 rounded-full"
      />
    </div>
  )


}
