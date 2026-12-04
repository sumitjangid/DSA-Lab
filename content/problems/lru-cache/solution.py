class LRUCache:
    def __init__(self, capacity):
        self.capacity = capacity
        self.values = {}

    def get(self, key):
        if key not in self.values:
            return -1
        value = self.values.pop(key)
        self.values[key] = value
        return value

    def put(self, key, value):
        if key in self.values:
            self.values.pop(key)
        self.values[key] = value
        if len(self.values) > self.capacity:
            oldest = next(iter(self.values))
            self.values.pop(oldest)
