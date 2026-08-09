"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ResetPasswordDto = exports.ForgotPasswordDto = exports.RegisterDto = exports.LoginDto = void 0;
const tslib_1 = require("tslib");
const class_validator_1 = require("class-validator");
class LoginDto {
}
exports.LoginDto = LoginDto;
tslib_1.__decorate([
    (0, class_validator_1.IsEmail)({}, { message: 'Format email tidak valid' }),
    (0, class_validator_1.IsNotEmpty)({ message: 'Email wajib diisi' }),
    tslib_1.__metadata("design:type", String)
], LoginDto.prototype, "email", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: 'Kata sandi wajib diisi' }),
    (0, class_validator_1.MinLength)(6, { message: 'Kata sandi minimal 6 karakter' }),
    (0, class_validator_1.MaxLength)(128, { message: 'Kata sandi maksimal 128 karakter' }),
    tslib_1.__metadata("design:type", String)
], LoginDto.prototype, "password", void 0);
class RegisterDto {
}
exports.RegisterDto = RegisterDto;
tslib_1.__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: 'Nama wajib diisi' }),
    (0, class_validator_1.IsString)({ message: 'Nama harus berupa teks' }),
    (0, class_validator_1.MinLength)(2, { message: 'Nama minimal 2 karakter' }),
    (0, class_validator_1.MaxLength)(100, { message: 'Nama maksimal 100 karakter' }),
    (0, class_validator_1.Matches)(/^[a-zA-Z\s]+$/, { message: 'Nama hanya boleh mengandung huruf dan spasi' }),
    tslib_1.__metadata("design:type", String)
], RegisterDto.prototype, "name", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsEmail)({}, { message: 'Format email tidak valid' }),
    (0, class_validator_1.IsNotEmpty)({ message: 'Email wajib diisi' }),
    (0, class_validator_1.MaxLength)(255, { message: 'Email maksimal 255 karakter' }),
    tslib_1.__metadata("design:type", String)
], RegisterDto.prototype, "email", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: 'Kata sandi wajib diisi' }),
    (0, class_validator_1.MinLength)(8, { message: 'Kata sandi minimal 8 karakter' }),
    (0, class_validator_1.MaxLength)(128, { message: 'Kata sandi maksimal 128 karakter' }),
    (0, class_validator_1.Matches)(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, {
        message: 'Kata sandi harus mengandung huruf besar, huruf kecil, dan angka',
    }),
    tslib_1.__metadata("design:type", String)
], RegisterDto.prototype, "password", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: 'Nomor telepon wajib diisi' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Matches)(/^08[0-9]{8,12}$/, { message: 'Format nomor telepon tidak valid (contoh: 081234567890)' }),
    tslib_1.__metadata("design:type", String)
], RegisterDto.prototype, "phone", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(20, { message: 'Kode referral maksimal 20 karakter' }),
    (0, class_validator_1.Matches)(/^[A-Z0-9]+$/, { message: 'Kode referral hanya boleh huruf besar dan angka' }),
    tslib_1.__metadata("design:type", String)
], RegisterDto.prototype, "referralCode", void 0);
class ForgotPasswordDto {
}
exports.ForgotPasswordDto = ForgotPasswordDto;
tslib_1.__decorate([
    (0, class_validator_1.IsEmail)({}, { message: 'Format email tidak valid' }),
    (0, class_validator_1.IsNotEmpty)({ message: 'Email wajib diisi' }),
    tslib_1.__metadata("design:type", String)
], ForgotPasswordDto.prototype, "email", void 0);
class ResetPasswordDto {
}
exports.ResetPasswordDto = ResetPasswordDto;
tslib_1.__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: 'Token wajib diisi' }),
    (0, class_validator_1.IsString)(),
    tslib_1.__metadata("design:type", String)
], ResetPasswordDto.prototype, "token", void 0);
tslib_1.__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: 'Kata sandi baru wajib diisi' }),
    (0, class_validator_1.MinLength)(8, { message: 'Kata sandi minimal 8 karakter' }),
    (0, class_validator_1.MaxLength)(128, { message: 'Kata sandi maksimal 128 karakter' }),
    (0, class_validator_1.Matches)(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, {
        message: 'Kata sandi harus mengandung huruf besar, huruf kecil, dan angka',
    }),
    tslib_1.__metadata("design:type", String)
], ResetPasswordDto.prototype, "newPassword", void 0);
//# sourceMappingURL=auth.dto.js.map