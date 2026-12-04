export function accountsMerge(accounts: string[][]): string[][] {
  const parent = Array.from({length:accounts.length},(_,i)=>i);
  const find=(x:number):number=>{if(parent[x]!==x)parent[x]=find(parent[x]);return parent[x];};
  const owner=new Map<string,number>();
  accounts.forEach((account,i)=>{for(let j=1;j<account.length;j++){const email=account[j];if(owner.has(email)) {const a=find(owner.get(email)!);const b=find(i);parent[b]=a;}else owner.set(email,i);}});
  const groups=new Map<number,Set<string>>();
  accounts.forEach((account,i)=>{const root=find(i);const set=groups.get(root)??new Set<string>();for(let j=1;j<account.length;j++)set.add(account[j]);groups.set(root,set);});
  const names=new Map<number,string>();accounts.forEach((account,i)=>names.set(find(i),account[0]));
  return Array.from(groups,([root,emails])=>[names.get(root)!,...Array.from(emails).sort()]);
}
