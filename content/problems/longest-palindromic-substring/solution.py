def longest_palindrome(text):
    start=end=0
    for i in range(len(text)):
        for left,right in ((i,i),(i,i+1)):
            while left>=0 and right<len(text) and text[left]==text[right]:
                left-=1; right+=1
            left+=1; length=right-left
            if length>end-start+1:
                start,end=left,left+length-1
    return text[start:end+1]
