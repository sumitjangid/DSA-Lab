export function wordBreak(s: string, dict: string[]): boolean {
  const words=new Set(dict); const dp=Array(s.length+1).fill(false); dp[0]=true;
  for(let end=1;end<=s.length;end++) for(let start=0;start<end;start++) if(dp[start]&&words.has(s.slice(start,end))){dp[end]=true;break;} return dp[s.length];
}
