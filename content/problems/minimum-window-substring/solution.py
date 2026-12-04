from collections import Counter

def min_window(s, t):
    if not t:
        return ''
    need=Counter(t); window={}; left=0; formed=0; required=len(need); best=(-1, -1)
    for right,ch in enumerate(s):
        window[ch]=window.get(ch,0)+1
        if ch in need and window[ch]==need[ch]: formed+=1
        while formed==required:
            if best[0]<0 or right-left+1<best[1]-best[0]+1: best=(left,right)
            removed=s[left]; window[removed]-=1
            if removed in need and window[removed]<need[removed]: formed-=1
            left+=1
    return '' if best[0]<0 else s[best[0]:best[1]+1]
