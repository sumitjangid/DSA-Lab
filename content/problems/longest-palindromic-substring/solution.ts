export function longestPalindrome(text:string):string{
 let start=0,end=0;
 for(let i=0;i<text.length;i++){
  for(const offset of [0,1]){
   let left=i,right=i+offset;
   while(left>=0&&right<text.length&&text[left]===text[right]){left--;right++;}
   left++;right--;
   if(right-left>end-start){start=left;end=right;}
  }
 }
 return text.slice(start,end+1);
}
