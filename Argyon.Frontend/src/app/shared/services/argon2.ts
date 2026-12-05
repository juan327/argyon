import { argon2id } from 'hash-wasm';

export interface Argon2idParams {
  password: string;
  salt: Uint8Array;
  memory: number; // KiB
  iterations: number;
  parallelism: number;
  hashLength: number;
}

// The output feeds the KEK and the AuthKey of every existing account: any change here must keep
// argon2.spec.ts passing, whose vectors were produced with the previous library (argon2-browser).
// It lives in its own file so that AuthService can load it (and its wasm) on demand.
export function Argon2idHash(params: Argon2idParams): Promise<Uint8Array> {
  return argon2id({
    // Encoded here, so the bytes being hashed do not depend on the library's string handling.
    password: new TextEncoder().encode(params.password),
    salt: params.salt,
    memorySize: params.memory,
    iterations: params.iterations,
    parallelism: params.parallelism,
    hashLength: params.hashLength,
    outputType: 'binary',
  });
}
