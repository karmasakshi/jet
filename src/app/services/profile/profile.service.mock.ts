import { ProfileRow, ProfileUpdate } from '@jet/types/supabase/profile.type';
import { PostgrestResponseSuccess } from '@supabase/postgrest-js';
import { FileObject, StorageError } from '@supabase/storage-js';

export class ProfileServiceMock {
  public async deleteAvatar(
    _publicUrl: string,
  ): Promise<{ data: FileObject[]; error: null } | { data: null; error: StorageError }> {
    return { data: [], error: null };
  }

  public getAvatarPublicUrl(_path: string): string {
    return '';
  }

  public selectProfile(): PromiseLike<PostgrestResponseSuccess<ProfileRow>> {
    return Promise.resolve({} as PostgrestResponseSuccess<ProfileRow>);
  }

  public updateAndSelectProfile(
    _profile: ProfileUpdate,
  ): PromiseLike<PostgrestResponseSuccess<ProfileRow>> {
    return Promise.resolve({} as PostgrestResponseSuccess<ProfileRow>);
  }

  public async uploadAvatar(
    _file: File,
  ): Promise<
    | { data: { fullPath: string; id: string; path: string }; error: null }
    | { data: null; error: StorageError }
  > {
    return { data: { fullPath: '', id: '', path: '' }, error: null };
  }
}
