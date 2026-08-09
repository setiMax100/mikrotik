import { IsNotEmpty, IsString, IsOptional, IsNumber, Min, Max, Matches, IsEmail, IsUUID, MinLength, MaxLength } from 'class-validator';

export class CreateRouterDto {
  @IsNotEmpty({ message: 'Nama router wajib diisi' })
  @IsString()
  @MinLength(2, { message: 'Nama router minimal 2 karakter' })
  @MaxLength(100, { message: 'Nama router maksimal 100 karakter' })
  @Matches(/^[a-zA-Z0-9\s\-_]+$/, { message: 'Nama router hanya boleh huruf, angka, spasi, -, dan _' })
  name!: string;

  @IsNotEmpty({ message: 'IP address wajib diisi' })
  @IsString()
  @Matches(/^(?:[0-9]{1,3}\.){3}[0-9]{1,3}$/, { message: 'Format IP address tidak valid' })
  ipAddress!: string;

  @IsOptional()
  @IsNumber()
  @Min(1)
  @Max(65535)
  apiPort?: number;

  @IsNotEmpty({ message: 'Username wajib diisi' })
  @IsString()
  @MinLength(1, { message: 'Username minimal 1 karakter' })
  @MaxLength(50, { message: 'Username maksimal 50 karakter' })
  username!: string;

  @IsNotEmpty({ message: 'Password wajib diisi' })
  @IsString()
  @MinLength(4, { message: 'Password minimal 4 karakter' })
  @MaxLength(100, { message: 'Password maksimal 100 karakter' })
  password!: string;
}

export class CreatePackageDto {
  @IsNotEmpty({ message: 'Nama paket wajib diisi' })
  @IsString()
  @MinLength(2, { message: 'Nama paket minimal 2 karakter' })
  @MaxLength(100, { message: 'Nama paket maksimal 100 karakter' })
  name!: string;

  @IsNotEmpty({ message: 'Harga wajib diisi' })
  @IsNumber()
  @Min(100, { message: 'Harga minimal Rp 100' })
  @Max(10000000, { message: 'Harga maksimal Rp 10.000.000' })
  price!: number;

  @IsNotEmpty({ message: 'Durasi wajib diisi' })
  @IsNumber()
  @Min(1, { message: 'Durasi minimal 1 menit' })
  @Max(43200, { message: 'Durasi maksimal 30 hari' })
  durationMinutes!: number;

  @IsOptional()
  @IsString()
  @MaxLength(50, { message: 'Bandwidth maksimal 50 karakter' })
  bandwidthLimit?: string;
}

export class CreateVoucherDto {
  @IsNotEmpty({ message: 'Router ID wajib diisi' })
  @IsUUID()
  routerId!: string;

  @IsNotEmpty({ message: 'Package ID wajib diisi' })
  @IsUUID()
  packageId!: string;

  @IsOptional()
  @IsNumber()
  @Min(1)
  @Max(1000, { message: 'Maksimal generate 1000 voucher sekaligus' })
  quantity?: number;
}

export class CreateTransactionDto {
  @IsNotEmpty({ message: 'Jumlah wajib diisi' })
  @IsNumber()
  @Min(100, { message: 'Jumlah minimal Rp 100' })
  @Max(10000000, { message: 'Jumlah maksimal Rp 10.000.000' })
  amount!: number;

  @IsNotEmpty({ message: 'Router ID wajib diisi' })
  @IsUUID()
  routerId!: string;

  @IsNotEmpty({ message: 'Package ID wajib diisi' })
  @IsUUID()
  packageId!: string;
}

export class CreateWithdrawalDto {
  @IsNotEmpty({ message: 'Jumlah wajib diisi' })
  @IsNumber()
  @Min(10000, { message: 'Minimal penarikan Rp 10.000' })
  @Max(100000000, { message: 'Maksimal penarikan Rp 100.000.000' })
  amount!: number;

  @IsNotEmpty({ message: 'Tipe wallet wajib diisi' })
  @IsString()
  walletType!: 'primary' | 'referral';

  @IsNotEmpty({ message: 'Nomor rekening wajib diisi' })
  @IsString()
  @MinLength(5, { message: 'Nomor rekening minimal 5 digit' })
  @MaxLength(30, { message: 'Nomor rekening maksimal 30 digit' })
  @Matches(/^[0-9]+$/, { message: 'Nomor rekening hanya boleh angka' })
  accountNumber!: string;

  @IsNotEmpty({ message: 'Nama pemilik rekening wajib diisi' })
  @IsString()
  @MinLength(2, { message: 'Nama minimal 2 karakter' })
  @MaxLength(100, { message: 'Nama maksimal 100 karakter' })
  @Matches(/^[a-zA-Z\s]+$/, { message: 'Nama hanya boleh huruf dan spasi' })
  accountName!: string;

  @IsNotEmpty({ message: 'Nama bank wajib diisi' })
  @IsString()
  @MinLength(2, { message: 'Nama bank minimal 2 karakter' })
  @MaxLength(50, { message: 'Nama bank maksimal 50 karakter' })
  @Matches(/^[a-zA-Z\s]+$/, { message: 'Nama bank hanya boleh huruf dan spasi' })
  bankName!: string;
}
