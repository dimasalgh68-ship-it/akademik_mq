export enum RoleCode {
  SUPER_ADMIN = 'SUPER_ADMIN',
  OPERATOR = 'OPERATOR',
  KEPALA_SEKOLAH = 'KEPALA_SEKOLAH',
  GURU = 'GURU',
  WALI_KELAS = 'WALI_KELAS',
  SISWA = 'SISWA',
  ORANG_TUA = 'ORANG_TUA',
}

export interface ApiMeta {
  page?: number;
  limit?: number;
  total?: number;
  totalPages?: number;
}

export interface ApiSuccessResponse<T> {
  success: true;
  message: string;
  data: T;
  meta: ApiMeta | null;
}

export interface ApiErrorResponse {
  success: false;
  message: string;
  errors: Record<string, unknown> | null;
  statusCode: number;
}

export interface AuthUserProfile {
  id: string;
  clerkId: string;
  email: string;
  fullName: string;
  avatarUrl: string | null;
  isActive: boolean;
  roles: RoleCode[];
  permissions: string[];
}
