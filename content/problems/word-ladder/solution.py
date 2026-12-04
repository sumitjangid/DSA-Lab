def ladder_length(begin, end, word_list):
    words=set(word_list)
    if end not in words:
        return 0
    queue=[begin]; length=1
    while queue:
        next_queue=[]
        for word in queue:
            if word==end:
                return length
            for i in range(len(word)):
                for code in range(ord('a'),ord('z')+1):
                    candidate=word[:i]+chr(code)+word[i+1:]
                    if candidate in words:
                        words.remove(candidate); next_queue.append(candidate)
        queue=next_queue; length+=1
    return 0
