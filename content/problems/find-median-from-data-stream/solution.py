import bisect

class MedianFinder:
    def __init__(self):
        self.values=[]

    def addNum(self, value):
        bisect.insort(self.values,value)

    def findMedian(self):
        mid=len(self.values)//2
        if len(self.values)%2:
            return self.values[mid]
        return (self.values[mid-1]+self.values[mid])/2
