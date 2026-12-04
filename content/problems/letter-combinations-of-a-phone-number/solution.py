def letter_combinations(digits):
    if not digits:
        return []
    mapping=['','','abc','def','ghi','jkl','mno','pqrs','tuv','wxyz']
    answer=[]
    def build(index,current):
        if index==len(digits):
            answer.append(current); return
        for char in mapping[int(digits[index])]:
            build(index+1,current+char)
    build(0,'')
    return answer
