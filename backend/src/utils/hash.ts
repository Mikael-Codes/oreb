import MurmurHash3 from 'murmurhash3js';

export function murmur64(text: string): number {
  // Get 64-bit hash by combining two 32-bit hashes
  const hash1 = MurmurHash3.x86.hash32(text);
  const hash2 = MurmurHash3.x86.hash32(text + '1');
  
  // Combine into a single 64-bit-like integer
  // Use high 32 bits and low 32 bits
  return Math.abs(hash1 * 0x100000000 + hash2);
}

