class LRUCache:
    def __init__(self, capacity):
        self.capacity = capacity
        self.entries = []

    def get(self, key):
        for i, (stored_key, value) in enumerate(self.entries):
            if stored_key == key:
                self.entries.pop(i)
                self.entries.append((key, value))
                return value
        return -1

    def put(self, key, value):
        self.entries = [(k, v) for k, v in self.entries if k != key]
        self.entries.append((key, value))
        if len(self.entries) > self.capacity:
            self.entries.pop(0)
