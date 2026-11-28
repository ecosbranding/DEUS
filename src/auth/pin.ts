import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
} from 'firebase/auth';
import { auth } from '../firebase';

export const PIN_MIN = 8;
export const PIN_MAX = 12;
export const NAME_MIN = 3;
export const NAME_MAX = 20;

export function digitsOnly(value: string) {
  return value.replace(/\D/g, '').slice(0, PIN_MAX);
}

export function pinIsValid(pin: string) {
  return new RegExp(`^\\d{${PIN_MIN},${PIN_MAX}}$`).test(pin);
}

// Solo letras, números y guion bajo, sin espacios.
export function cleanName(value: string) {
  return value.replace(/[^a-zA-Z0-9_]/g, '').slice(0, NAME_MAX);
}

export function nameIsValid(name: string) {
  return new RegExp(`^[a-zA-Z0-9_]{${NAME_MIN},${NAME_MAX}}$`).test(name);
}

const toEmail = (name: string) => `${name.toLowerCase()}@deus.app`;
const toPassword = (pin: string) => `@${pin}*`;

export async function createPinAccount(pin: string, displayName: string) {
  const cred = await createUserWithEmailAndPassword(auth, toEmail(displayName), toPassword(pin));
  await updateProfile(cred.user, { displayName });
  return cred;
}

export async function loginWithPin(pin: string, displayName: string) {
  return signInWithEmailAndPassword(auth, toEmail(displayName), toPassword(pin));
}
