import { Argon2idHash } from './argon2';

// Reference outputs generated in a browser with argon2-browser 1.18.0, the library that derived the
// keys of the existing accounts (memory 64 MiB, 3 iterations, parallelism 1, 32 bytes).
// Passwords are stored as UTF-16 code units to keep unusual characters exact.
const VECTORS: { codes: number[]; repeat: number[] | null; salt: string; expected: string }[] = [
  { codes: [112, 97, 115, 115, 119, 111, 114, 100], repeat: null, salt: '00112233445566778899aabbccddeeff', expected: '2b75abb5c8a3994c5d5542449bbc6862aa0a0b7627d8f01bc6ad572c90d3b202' },
  { codes: [97], repeat: null, salt: '1f30415263748596a7b8c9daebfc0d1e', expected: '1c4a09787f515924d3156bf68750cb8ec550d365a437245ef0e954a279a17064' },
  { codes: [99, 111, 110, 116, 114, 97, 115, 101, 241, 97, 32, 209, 97, 110, 100, 250, 32, 225, 233, 237, 243, 250], repeat: null, salt: '3e4f60718293a4b5c6d7e8f90a1b2c3d', expected: '859ffe92207f5e2a6a90a87d97b4903dbc081dd136b8c7ea46a77cd0c200648b' },
  { codes: [233, 32, 118, 115, 32, 101, 769], repeat: null, salt: '5d6e7f90a1b2c3d4e5f60718293a4b5c', expected: 'f30a4b26710f1494f83c92da62bfc20eac8250756586944a52b5fdaf9c5ef986' },
  { codes: [101, 769], repeat: null, salt: '7c8d9eafc0d1e2f30415263748596a7b', expected: '0eed184c62809304edb9164c5035cf6f4c29eeea84793350dc43eebca6b6a522' },
  { codes: [55357, 56592, 55358, 56800, 32, 101, 109, 111, 106, 105], repeat: null, salt: '9bacbdcedff00112233445566778899a', expected: '512c75aa81ad851b911bdcd7a50312f0d718b2dfe5dabf0c54a67039880018a9' },
  { codes: [32, 32, 115, 112, 97, 99, 101, 115, 32, 32], repeat: null, salt: 'bacbdcedfe0f2031425364758697a8b9', expected: '0cb25856a5198a727b757dbdc23d03af013e65be02974418806f163e6eb29b81' },
  { codes: [], repeat: [120, 500], salt: 'd9eafb0c1d2e3f5061728394a5b6c7d8', expected: '3f3e16ba4beb48a741bfe83bba5e23f65ad5cce84afeb677ad111597900fa700' },
  { codes: [110, 117, 108, 0, 105, 110, 115, 105, 100, 101], repeat: null, salt: 'f8091a2b3c4d5e6f8091a2b3c4d5e6f7', expected: '4f98f9a3304ecbbcdb120ceb4fde3e2f05b90d0276e963478537d43fdb14ca49' },
  { codes: [108, 111, 110, 101, 55296, 115, 117, 114, 114, 111, 103, 97, 116, 101], repeat: null, salt: '1728394a5b6c7d8e9fb0c1d2e3f40516', expected: 'ea480a8a0abd747adabed116e1fc39d471a6c2df2b866a6e98d46775f90d9286' },
  { codes: [64257, 32, 9312, 32, 197], repeat: null, salt: '364758697a8b9cadbecfe0f102132435', expected: '63d73e3aa7ac8e869eec22d0837b23b6e0e3e044fde23f41e7238045f28f646e' },
  { codes: [20013, 25991, 23494, 30721], repeat: null, salt: '5566778899aabbccddeeff1021324354', expected: '35715da3e496f8a20f2d2523269e2b04fb3cc39cfdfa88fc48d616c6cb77bcab' },
  { codes: [36, 97, 114, 103, 111, 110, 50, 105, 100, 36, 118, 61, 49, 57], repeat: null, salt: '748596a7b8c9daebfc0d1e2f40516273', expected: 'a7e6600a75e26dd9bcf34f8e8d36c52ca7834ed1149777b611e1afab02c3b5d2' },
  { codes: [33, 34, 35, 37, 38, 47, 40, 41, 61, 63], repeat: null, salt: '93a4b5c6d7e8f90a1b2c3d4e5f708192', expected: '06c85a6ce1d3d58d762b7107fac32f91e31fac1a0b8499c504fcf57fac8da907' },
];

const fromHex = (hex: string) => Uint8Array.from(hex.match(/../g)!, (byte) => parseInt(byte, 16));
const toHex = (bytes: Uint8Array) =>
  Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('');

describe('Argon2idHash compatibility with argon2-browser', () => {
  it.each(VECTORS)('matches the reference output (salt $salt)', async (vector) => {
    const password = vector.repeat
      ? String.fromCharCode(vector.repeat[0]).repeat(vector.repeat[1])
      : String.fromCharCode(...vector.codes);

    const hash = await Argon2idHash({
      password,
      salt: fromHex(vector.salt),
      memory: 64 * 1024,
      iterations: 3,
      parallelism: 1,
      hashLength: 32,
    });

    expect(toHex(hash)).toBe(vector.expected);
  });
});
