import { TestBed } from '@angular/core/testing';
import { SUPABASE_CLIENT } from '@jet/injection-tokens/supabase-client.injection-token';
import { AuthChangeEvent, Session } from '@supabase/supabase-js';
import { LoggerService } from '../logger/logger.service';
import { LoggerServiceMock } from '../logger/logger.service.mock';
import { UserService } from './user.service';

const createAccessToken = (payload: object): string =>
  ['{"alg":"HS256","typ":"JWT"}', JSON.stringify(payload), 'signature']
    .map((part) => btoa(part).replaceAll('=', ''))
    .join('.');

const createSession = (accessToken: string): Session =>
  ({ access_token: accessToken, user: { email: 'user@example.com' } }) as Session;

describe('UserService', () => {
  let service: UserService;
  let emitAuthStateChange: (event: AuthChangeEvent, session: null | Session) => void;
  let signOut: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    signOut = vi.fn();

    TestBed.configureTestingModule({
      providers: [
        {
          provide: SUPABASE_CLIENT,
          useValue: {
            auth: {
              onAuthStateChange: (
                callback: (event: AuthChangeEvent, session: null | Session) => void,
              ): void => {
                emitAuthStateChange = callback;
              },
              signOut,
            },
          },
        },
        { provide: LoggerService, useClass: LoggerServiceMock },
      ],
    });
    service = TestBed.inject(UserService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should wait for the initial session', async () => {
    let hasInitialSession = false;
    void service.waitForInitialSession().then(() => (hasInitialSession = true));

    await Promise.resolve();
    expect(hasInitialSession).toBe(false);

    emitAuthStateChange('INITIAL_SESSION', createSession(createAccessToken({})));
    await service.waitForInitialSession();

    expect(hasInitialSession).toBe(true);
    expect(service.isSignedIn()).toBe(true);
  });

  it('should identify an admin from the access token', () => {
    emitAuthStateChange(
      'SIGNED_IN',
      createSession(createAccessToken({ app_metadata: { app_role: 'admin' } })),
    );

    expect(service.isAdmin()).toBe(true);
  });

  it('should not identify an admin when the access token cannot be decoded', () => {
    emitAuthStateChange('SIGNED_IN', createSession('malformed-token'));

    expect(service.isAdmin()).toBe(false);
  });

  it('should sign out of the current session only', async () => {
    signOut.mockResolvedValue({ error: null });

    await service.signOut();

    expect(signOut).toHaveBeenCalledWith({ scope: 'local' });
  });

  it('should not throw when the session is removed but revoking it fails', async () => {
    emitAuthStateChange('SIGNED_IN', createSession(createAccessToken({})));
    signOut.mockImplementation(async () => {
      emitAuthStateChange('SIGNED_OUT', null);
      throw new Error('Failed to fetch');
    });

    await expect(service.signOut()).resolves.toBeUndefined();
    expect(service.isSignedIn()).toBe(false);
  });

  it('should throw when the user is still signed in after signing out fails', async () => {
    emitAuthStateChange('SIGNED_IN', createSession(createAccessToken({})));
    signOut.mockRejectedValue(new Error('Failed to sign out'));

    await expect(service.signOut()).rejects.toThrow('Failed to sign out');
  });
});
