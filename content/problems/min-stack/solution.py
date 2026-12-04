class MinStack:
    def __init__(self):
        self.values = []
        self.minimums = []

    def push(self, value):
        self.values.append(value)
        self.minimums.append(value if not self.minimums else min(value, self.minimums[-1]))

    def pop(self):
        self.values.pop()
        self.minimums.pop()

    def top(self):
        return self.values[-1]

    def getMin(self):
        return self.minimums[-1]
