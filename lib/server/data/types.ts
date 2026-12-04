import "server-only";
import type { Album, Photo, Target, User } from "@/lib/library";

export type Channel = "whatsapp" | "sms" | "email";

export type NewPhoto = Omit<Photo, "id" | "hasThumb"> & { fingerprint: string };

export type PhotoRecord = Photo & { fingerprint: string; ready: boolean; createdAt: string };

export type BookRecord = { id: string; title: string; pages: number; updatedAt: string };

/** `book` is the Studio's book, as saved. */
export type BookContent = { title: string; pages: number; book: unknown };

/** Everything the app needs from the account system and database. Every method acts only for the given owner. */
export interface Data {
  sendCode(target: Target, channel: Channel, audience?: "staff"): Promise<void>;
  /** Local development only: the code that would have been sent. */
  peekCode(target: Target): Promise<string | null>;
  /** Signs the person in (sets cookies). Returns null if the code is wrong or has expired. */
  verifyCode(target: Target, code: string): Promise<User | null>;
  currentUser(): Promise<User | null>;
  signOut(): Promise<void>;
  updateProfile(userId: string, patch: Partial<Pick<User, "name" | "marketingConsent">>): Promise<void>;
  /** Sends a code to a number or address the signed-in person wants to add as a way to log in. */
  sendLinkCode(userId: string, target: Target): Promise<void>;
  /** False if the code is wrong or has expired. */
  confirmLink(userId: string, target: Target, code: string): Promise<boolean>;
  /** Removes the account itself. Their files and records must be cleared first. */
  deleteUser(userId: string): Promise<void>;

  /** Includes uploads that have not finished (ready: false). */
  photoRecords(ownerId: string): Promise<PhotoRecord[]>;
  photoRecord(ownerId: string, id: string): Promise<PhotoRecord | null>;
  addPhoto(ownerId: string, photo: NewPhoto): Promise<PhotoRecord>;
  finishPhoto(ownerId: string, id: string, result: { bytes: number; hasThumb: boolean }): Promise<void>;
  removePhotos(ownerId: string, ids: string[]): Promise<void>;

  albums(ownerId: string): Promise<Album[]>;
  createAlbum(ownerId: string, name: string): Promise<string>;
  deleteAlbum(ownerId: string, albumId: string): Promise<void>;
  addToAlbum(ownerId: string, albumId: string, photoIds: string[]): Promise<void>;
  removeFromAlbum(ownerId: string, albumId: string, photoIds: string[]): Promise<void>;

  /** Newest first. */
  bookRecords(ownerId: string): Promise<BookRecord[]>;
  bookRecord(ownerId: string, id: string): Promise<(BookRecord & { book: unknown }) | null>;
  addBook(ownerId: string, content: BookContent): Promise<BookRecord>;
  /** Null if there is no such book of theirs. */
  updateBook(ownerId: string, id: string, content: BookContent): Promise<BookRecord | null>;
  /** Does nothing if there is no such book of theirs. */
  removeBook(ownerId: string, id: string): Promise<void>;
}
