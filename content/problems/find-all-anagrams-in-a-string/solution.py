from collections import Counter

def find_anagrams(text, part):
    if len(part)>len(text): return []
    need=Counter(part); window=Counter(text[:len(part)]); answer=[]
    if window==need: answer.append(0)
    for i in range(len(part),len(text)):
        outgoing=text[i-len(part)]; incoming=text[i]
        window[outgoing]-=1
        if window[outgoing]==0: del window[outgoing]
        window[incoming]+=1
        if window==need: answer.append(i-len(part)+1)
    return answer
