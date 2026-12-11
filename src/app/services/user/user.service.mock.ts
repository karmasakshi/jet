import { computed, Signal, signal, WritableSignal } from '@angular/core';
import { CustomUserAppMetadata } from '@jet/interfaces/custom-user-app-metadata.interface';
import {
  AuthError,
  AuthOtpResponse,
  AuthResponse,
  AuthTokenResponsePassword,
  OAuthResponse,
  Provider,
  Session,
  SignInWithPasswordlessCredentials,
  User,
  UserAttributes,
  UserResponse,
  VerifyOtpParams,
} from '@supabase/supabase-js';
import { jwtDecode } from 'jwt-decode';

export class UserServiceMock {
  readonly #session: WritableSignal<null | Session>;

  public readonly hasEmail: Signal<boolean>;
  public readonly isAdmin: Signal<boolean>;
  public readonly isSignedIn: Signal<boolean>;
  public readonly user: Signal<null | User>;

  public constructor() {
    this.#session = signal(null);

    this.hasEmail = computed(() => Boolean(this.#session()?.user.email));

    this.isAdmin = computed(() => {
      const session = this.#session();

      if (session === null) {
        return false;
      }

      try {
        return (
          jwtDecode<{ app_metadata: CustomUserAppMetadata }>(session.access_token).app_metadata
            .app_role === 'admin'
        );
      } catch {
        return false;
      }
    });

    this.isSignedIn = computed(() => this.#session() !== null);

    this.user = computed(() => this.#session()?.user ?? null);
  }

  public async resetPasswordForEmail(
    _email: string,
  ): Promise<{ data: null; error: AuthError } | { data: Record<string, unknown>; error: null }> {
    return { data: {}, error: null };
  }

  public async signInWithOauth(_provider: Provider, _returnUrl: string): Promise<OAuthResponse> {
    return {} as OAuthResponse;
  }

  public async signInWithOtp(
    _credentials: SignInWithPasswordlessCredentials,
    _returnUrl?: string,
  ): Promise<AuthOtpResponse> {
    return {} as AuthOtpResponse;
  }

  public async signInWithPassword(
    _email: string,
    _password: string,
  ): Promise<AuthTokenResponsePassword> {
    return {} as AuthTokenResponsePassword;
  }

  public async signOut(): Promise<void> {
    // Do nothing
  }

  public async signUp(
    _email: string,
    _password: string,
    _returnUrl: string,
  ): Promise<AuthResponse> {
    return {} as AuthResponse;
  }

  public async updateUser(_userAttributes: UserAttributes): Promise<UserResponse> {
    return {} as UserResponse;
  }

  public async waitForInitialSession(): Promise<void> {
    // Do nothing
  }

  public async verifyOtp(_params: VerifyOtpParams): Promise<AuthResponse> {
    return {} as AuthResponse;
  }
}
