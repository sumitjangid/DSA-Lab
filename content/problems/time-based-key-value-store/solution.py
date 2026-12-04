from bisect import bisect_right

class TimeMap:
    def __init__(self):
        self.values = {}

    def set(self, key, value, timestamp):
        self.values.setdefault(key, []).append((timestamp, value))

    def get(self, key, timestamp):
        entries = self.values.get(key, [])
        index = bisect_right(entries, (timestamp, chr(0x10ffff))) - 1
        return entries[index][1] if index >= 0 else ''
