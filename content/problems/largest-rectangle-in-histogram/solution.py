def largest_rectangle_area(height):
    stack=[]; best=0
    for i,current in enumerate(height+[0]):
        while stack and current<height[stack[-1]]:
            h=height[stack.pop()]; left=stack[-1] if stack else -1
            best=max(best,h*(i-left-1))
        stack.append(i)
    return best
