import "server-only";

const env = process.env;

export const supabaseConfig =
  env.SUPABASE_URL && env.SUPABASE_ANON_KEY && env.SUPABASE_SERVICE_ROLE_KEY
    ? { url: env.SUPABASE_URL, anonKey: env.SUPABASE_ANON_KEY, serviceKey: env.SUPABASE_SERVICE_ROLE_KEY }
    : null;

export const r2Config =
  env.R2_ACCOUNT_ID && env.R2_ACCESS_KEY_ID && env.R2_SECRET_ACCESS_KEY && env.R2_BUCKET
    ? { accountId: env.R2_ACCOUNT_ID, accessKeyId: env.R2_ACCESS_KEY_ID, secretAccessKey: env.R2_SECRET_ACCESS_KEY, bucket: env.R2_BUCKET }
    : null;

/**
 * Without Supabase and R2, accounts and photos live in `.data/` on this computer.
 * That is for development only: local log-in shows the code on screen, so anyone could use any number.
 */
export const localAllowed = env.NODE_ENV !== "production" || env.NCHETA_ALLOW_LOCAL === "1";

export const accountsReady = !!supabaseConfig || localAllowed;
export const storageReady = !!r2Config || localAllowed;

/** An error whose message is safe to show to the person using the app. */
export class UserError extends Error {
  constructor(message: string, public status = 400) {
    super(message);
  }
}
