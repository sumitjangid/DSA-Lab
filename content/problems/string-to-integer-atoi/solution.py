def my_atoi(text):
    i=0; sign=1; answer=0
    while i<len(text) and text[i]==' ': i+=1
    if i<len(text) and text[i] in '+-': sign=-1 if text[i]=='-' else 1; i+=1
    while i<len(text) and text[i].isdigit():
        answer=answer*10+int(text[i])
        if sign*answer<=-2147483648: return -2147483648
        if sign*answer>=2147483647: return 2147483647
        i+=1
    return sign*answer
