export class Trie {
  private root = new TrieNode();

  insert(word: string): void {
    let node = this.root;
    for (const char of word) {
      if (!node.children.has(char)) node.children.set(char, new TrieNode());
      node = node.children.get(char)!;
    }
    node.end = true;
  }

  search(word: string): boolean {
    const node = this.find(word);
    return node !== null && node.end;
  }

  startsWith(prefix: string): boolean {
    return this.find(prefix) !== null;
  }

  private find(text: string): TrieNode | null {
    let node = this.root;
    for (const char of text) {
      const next = node.children.get(char);
      if (!next) return null;
      node = next;
    }
    return node;
  }
}

class TrieNode {
  children = new Map<string, TrieNode>();
  end = false;
}
