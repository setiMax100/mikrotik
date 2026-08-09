"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateWithdrawalDto = exports.CreateTransactionDto = exports.CreateVoucherDto = exports.CreatePackageDto = exports.CreateRouterDto = void 0;
const tslib_1 = require("tslib");
const class_validator_1 = require("class-validator");
class CreateRouterDto {
}
exports.CreateRouterDto = CreateRouterDto;
tslib_1.__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: 'Nama router wajib diisi' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(2, { message: 'Nama router minimal 2 karakter' }),
    (0, class_validator_1.MaxLength)(100, { message: 'Nama router maksimal 100 karakter' }),
    (0, class_validator_1.Matches)(/^[a-zA-Z0-9\s\-_]+$/, { message: 'Nama router hanya boleh huruf, angka, spasi, -, dan _' }),
    tslib_1.__metadata("design:type", String)
], CreateRouterDto.prototype, "name", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: 'IP address wajib diisi' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Matches)(/^(?:[0-9]{1,3}\.){3}[0-9]{1,3}$/, { message: 'Format IP address tidak valid' }),
    tslib_1.__metadata("design:type", String)
], CreateRouterDto.prototype, "ipAddress", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(65535),
    tslib_1.__metadata("design:type", Number)
], CreateRouterDto.prototype, "apiPort", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: 'Username wajib diisi' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(1, { message: 'Username minimal 1 karakter' }),
    (0, class_validator_1.MaxLength)(50, { message: 'Username maksimal 50 karakter' }),
    tslib_1.__metadata("design:type", String)
], CreateRouterDto.prototype, "username", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: 'Password wajib diisi' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(4, { message: 'Password minimal 4 karakter' }),
    (0, class_validator_1.MaxLength)(100, { message: 'Password maksimal 100 karakter' }),
    tslib_1.__metadata("design:type", String)
], CreateRouterDto.prototype, "password", void 0);
class CreatePackageDto {
}
exports.CreatePackageDto = CreatePackageDto;
tslib_1.__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: 'Nama paket wajib diisi' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(2, { message: 'Nama paket minimal 2 karakter' }),
    (0, class_validator_1.MaxLength)(100, { message: 'Nama paket maksimal 100 karakter' }),
    tslib_1.__metadata("design:type", String)
], CreatePackageDto.prototype, "name", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: 'Harga wajib diisi' }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(100, { message: 'Harga minimal Rp 100' }),
    (0, class_validator_1.Max)(10000000, { message: 'Harga maksimal Rp 10.000.000' }),
    tslib_1.__metadata("design:type", Number)
], CreatePackageDto.prototype, "price", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: 'Durasi wajib diisi' }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1, { message: 'Durasi minimal 1 menit' }),
    (0, class_validator_1.Max)(43200, { message: 'Durasi maksimal 30 hari' }),
    tslib_1.__metadata("design:type", Number)
], CreatePackageDto.prototype, "durationMinutes", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(50, { message: 'Bandwidth maksimal 50 karakter' }),
    tslib_1.__metadata("design:type", String)
], CreatePackageDto.prototype, "bandwidthLimit", void 0);
class CreateVoucherDto {
}
exports.CreateVoucherDto = CreateVoucherDto;
tslib_1.__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: 'Router ID wajib diisi' }),
    (0, class_validator_1.IsUUID)(),
    tslib_1.__metadata("design:type", String)
], CreateVoucherDto.prototype, "routerId", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: 'Package ID wajib diisi' }),
    (0, class_validator_1.IsUUID)(),
    tslib_1.__metadata("design:type", String)
], CreateVoucherDto.prototype, "packageId", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(1000, { message: 'Maksimal generate 1000 voucher sekaligus' }),
    tslib_1.__metadata("design:type", Number)
], CreateVoucherDto.prototype, "quantity", void 0);
class CreateTransactionDto {
}
exports.CreateTransactionDto = CreateTransactionDto;
tslib_1.__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: 'Jumlah wajib diisi' }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(100, { message: 'Jumlah minimal Rp 100' }),
    (0, class_validator_1.Max)(10000000, { message: 'Jumlah maksimal Rp 10.000.000' }),
    tslib_1.__metadata("design:type", Number)
], CreateTransactionDto.prototype, "amount", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: 'Router ID wajib diisi' }),
    (0, class_validator_1.IsUUID)(),
    tslib_1.__metadata("design:type", String)
], CreateTransactionDto.prototype, "routerId", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: 'Package ID wajib diisi' }),
    (0, class_validator_1.IsUUID)(),
    tslib_1.__metadata("design:type", String)
], CreateTransactionDto.prototype, "packageId", void 0);
class CreateWithdrawalDto {
}
exports.CreateWithdrawalDto = CreateWithdrawalDto;
tslib_1.__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: 'Jumlah wajib diisi' }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(10000, { message: 'Minimal penarikan Rp 10.000' }),
    (0, class_validator_1.Max)(100000000, { message: 'Maksimal penarikan Rp 100.000.000' }),
    tslib_1.__metadata("design:type", Number)
], CreateWithdrawalDto.prototype, "amount", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: 'Tipe wallet wajib diisi' }),
    (0, class_validator_1.IsString)(),
    tslib_1.__metadata("design:type", String)
], CreateWithdrawalDto.prototype, "walletType", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: 'Nomor rekening wajib diisi' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(5, { message: 'Nomor rekening minimal 5 digit' }),
    (0, class_validator_1.MaxLength)(30, { message: 'Nomor rekening maksimal 30 digit' }),
    (0, class_validator_1.Matches)(/^[0-9]+$/, { message: 'Nomor rekening hanya boleh angka' }),
    tslib_1.__metadata("design:type", String)
], CreateWithdrawalDto.prototype, "accountNumber", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: 'Nama pemilik rekening wajib diisi' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(2, { message: 'Nama minimal 2 karakter' }),
    (0, class_validator_1.MaxLength)(100, { message: 'Nama maksimal 100 karakter' }),
    (0, class_validator_1.Matches)(/^[a-zA-Z\s]+$/, { message: 'Nama hanya boleh huruf dan spasi' }),
    tslib_1.__metadata("design:type", String)
], CreateWithdrawalDto.prototype, "accountName", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: 'Nama bank wajib diisi' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(2, { message: 'Nama bank minimal 2 karakter' }),
    (0, class_validator_1.MaxLength)(50, { message: 'Nama bank maksimal 50 karakter' }),
    (0, class_validator_1.Matches)(/^[a-zA-Z\s]+$/, { message: 'Nama bank hanya boleh huruf dan spasi' }),
    tslib_1.__metadata("design:type", String)
], CreateWithdrawalDto.prototype, "bankName", void 0);
//# sourceMappingURL=create.dto.js.map