import { IsEmail, IsNotEmpty, IsString, MinLength, MaxLength, Matches, IsOptional } from 'class-validator';

export class LoginDto {
  @IsEmail({}, { message: 'Format email tidak valid' })
  @IsNotEmpty({ message: 'Email wajib diisi' })
  email!: string;

  @IsNotEmpty({ message: 'Kata sandi wajib diisi' })
  @MinLength(6, { message: 'Kata sandi minimal 6 karakter' })
  @MaxLength(128, { message: 'Kata sandi maksimal 128 karakter' })
  password!: string;
}

export class RegisterDto {
  @IsNotEmpty({ message: 'Nama wajib diisi' })
  @IsString({ message: 'Nama harus berupa teks' })
  @MinLength(2, { message: 'Nama minimal 2 karakter' })
  @MaxLength(100, { message: 'Nama maksimal 100 karakter' })
  @Matches(/^[a-zA-Z\s]+$/, { message: 'Nama hanya boleh mengandung huruf dan spasi' })
  name!: string;

  @IsEmail({}, { message: 'Format email tidak valid' })
  @IsNotEmpty({ message: 'Email wajib diisi' })
  @MaxLength(255, { message: 'Email maksimal 255 karakter' })
  email!: string;

  @IsNotEmpty({ message: 'Kata sandi wajib diisi' })
  @MinLength(8, { message: 'Kata sandi minimal 8 karakter' })
  @MaxLength(128, { message: 'Kata sandi maksimal 128 karakter' })
  @Matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, {
    message: 'Kata sandi harus mengandung huruf besar, huruf kecil, dan angka',
  })
  password!: string;

  @IsNotEmpty({ message: 'Nomor telepon wajib diisi' })
  @IsString()
  @Matches(/^08[0-9]{8,12}$/, { message: 'Format nomor telepon tidak valid (contoh: 081234567890)' })
  phone!: string;

  @IsOptional()
  @IsString()
  @MaxLength(20, { message: 'Kode referral maksimal 20 karakter' })
  @Matches(/^[A-Z0-9]+$/, { message: 'Kode referral hanya boleh huruf besar dan angka' })
  referralCode?: string;
}

export class ForgotPasswordDto {
  @IsEmail({}, { message: 'Format email tidak valid' })
  @IsNotEmpty({ message: 'Email wajib diisi' })
  email!: string;
}

export class ResetPasswordDto {
  @IsNotEmpty({ message: 'Token wajib diisi' })
  @IsString()
  token!: string;

  @IsNotEmpty({ message: 'Kata sandi baru wajib diisi' })
  @MinLength(8, { message: 'Kata sandi minimal 8 karakter' })
  @MaxLength(128, { message: 'Kata sandi maksimal 128 karakter' })
  @Matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, {
    message: 'Kata sandi harus mengandung huruf besar, huruf kecil, dan angka',
  })
  newPassword!: string;
}
