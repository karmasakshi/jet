/* eslint-disable @typescript-eslint/no-unused-vars */

import { ProfileUpdate } from '@jet/types/supabase/profile.type';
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

  public async selectProfile(): Promise<void> {
    return Promise.resolve();
  }

  public async updateAndSelectProfile(_profile: ProfileUpdate): Promise<void> {
    return Promise.resolve();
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
