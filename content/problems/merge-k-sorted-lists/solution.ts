export function mergeKLists(lists:number[][]):number[]{const answer:number[]=[];for(let i=0;i<lists.length;i++){answer.push(...lists[i]);}return answer.sort((a,b)=>a-b);}
