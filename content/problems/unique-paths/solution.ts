export function uniquePaths(m:number,n:number):number{const row=Array(n).fill(1);for(let r=1;r<m;r++)for(let c=1;c<n;c++)row[c]+=row[c-1];return row[n-1];}
