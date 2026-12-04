export function myAtoi(text:string):number{
 let i=0,sign=1,answer=0;while(text[i]===" ")i++;
 if(text[i]==="+"||text[i]==="-"){sign=text[i]==="-"?-1:1;i++;}
 while(/[0-9]/.test(text[i]??"")){
   const digit=Number(text[i]);
   if(answer>(2147483647-digit)/10) return sign===1?2147483647:-2147483648;
   answer=answer*10+digit;i++;
 }
 return sign*answer;
}
