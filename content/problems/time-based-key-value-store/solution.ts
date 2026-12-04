export class TimeMap {
  private values = new Map<string, Array<[number,string]>>();
  set(key: string, value: string, timestamp: number): void { const entries=this.values.get(key)??[]; entries.push([timestamp,value]); this.values.set(key,entries); }
  get(key: string, timestamp: number): string {
    const entries=this.values.get(key); if(!entries) return "";
    let left=0,right=entries.length-1,answer="";
    while(left<=right){const mid=left+Math.floor((right-left)/2);if(entries[mid][0]<=timestamp){answer=entries[mid][1];left=mid+1;}else right=mid-1;}return answer;
  }
}
