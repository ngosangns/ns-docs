---
area: technology
domain: programming-languages
type: tool
title: LaraCart
description: "LaraCart (lukepolo/laracart, MIT) là gói giỏ hàng cho Laravel: giỏ lưu trong session, nhiều giỏ, coupon, phí và thuế theo từng dòng hàng. Bản 2.7.0 ngày 25/03/2026; CI chạy PHP 8.2, 8.3 và 8.4."
timestamp: "2027-01-02T00:00:00.000Z"
tags:
  - technology
  - programming-languages
  - php
  - laravel
  - shopping-cart
  - ecommerce
resource: https://github.com/lukepolo/laracart
---

# LaraCart

[LaraCart](https://github.com/lukepolo/laracart) là gói Composer `lukepolo/laracart` cho Laravel, dùng để làm giỏ hàng cho website bán hàng. Tài liệu ở [laracart.lukepolo.com](http://laracart.lukepolo.com/).

Ngày 02/01/2027 (commit `2c78570`): repo tạo ngày 18/06/2015, 580 sao, bản mới nhất 2.7.0 ngày 25/03/2026 (cũng là commit cuối), giấy phép MIT.

Đã đọc README, `composer.json`, `LICENSE`, CI, `src/LaraCart.php`, `src/CartItem.php`, file cấu hình và danh sách file test. **Chưa cài, chưa chạy test**.

## Tính năng (theo README)

- Coupon, giảm giá theo số tiền cố định hoặc phần trăm.
- Giỏ theo session, nhiều giỏ (instance) trong cùng một phiên.
- Dùng chung giỏ giữa nhiều thiết bị khi người dùng đăng nhập (tuỳ chọn).
- Phí như phí giao hàng.
- Thuế tính theo từng món.
- Định dạng tiền theo locale và mã tiền tệ.
- Dòng hàng con (sub-item) lồng nhau, tổng tính cả chuỗi.
- Gắn model Eloquent của sản phẩm vào từng dòng và vào cả giỏ.

## Cách hoạt động

- `LaraCart` (`src/LaraCart.php`, 909 dòng) giữ đối tượng `Cart` trong session của Laravel, khoá `laracart.<tên giỏ>`. Danh sách giỏ cũng nằm trong session, mặc định là `default`.
- `update()` ghi giỏ vào session. Khi `cross_devices` bật và người dùng đã đăng nhập, session id được lưu vào cột `cart_session_id` của bảng `users` (cấu hình `database.table`), và phiên được khôi phục khi đăng nhập trên thiết bị khác. Mặc định tắt.
- Mỗi dòng hàng (`CartItem`) có một hash là md5 của JSON các trường (`LaraCartHasher`), bỏ qua `qty`, `model` và các option nằm trong `excludeFromHash`. Thêm cùng một món với cùng tuỳ chọn thì cộng số lượng vào một dòng; tuỳ chọn khác thì thành dòng riêng. Kết luận này đọc từ `generateHash()`, chưa chạy để kiểm chứng.
- Coupon: `Fixed` và `Percentage`; `CouponTrait` kiểm tra số tiền tối thiểu, mức giảm tối đa và khoảng ngày hiệu lực, rồi gắn mức giảm vào từng món.
- Phí: `addFee()` có cờ chịu thuế; tổng phí và thuế phí tách riêng (`feeSubTotal`, `feeTaxTotal`).
- Thuế: cờ `taxable` khi thêm dòng; có `taxTotal()` và `taxSummary()`.
- Tổng: `subTotal`, `total`, `netTotal`, `discountTotal`, `itemTotals`. Tham số `$format` chọn chuỗi đã định dạng (cần `ext-intl`) hoặc số nguyên theo cent, tuỳ cấu hình.

## Stack

- PHP `^8.2` với `ext-intl`; Laravel `illuminate/support`, `session`, `events` phiên bản 11 đến 13.
- Test: PHPUnit 10.5 đến 12.5, Orchestra Testbench 10 đến 11, Mockery. Khoảng 11 file test trong `tests/` (Totals, Coupons, Fees, CrossDevice, SubItems và các file khác).
- CI (GitHub Actions) chạy PHP 8.2, 8.3, 8.4 với `vendor/bin/phpunit --no-coverage`.
- Gói có service provider và Facade `LaraCart`, cài bằng `composer require lukepolo/laracart`.

## Dùng khi nào

- Website Laravel cần giỏ có nhiều giỏ, coupon, phí giao hàng và thuế theo từng món.
- Gói chỉ lo giỏ. Không có đơn hàng, thanh toán hay tồn kho.
- Giỏ nằm trong session, không phải bảng riêng. Nếu cần lịch sử giỏ hoặc giỏ bền trong database, phải tự làm thêm.

## Giấy phép

MIT, bản quyền 2015 Luke Policinski.

## Chưa kiểm chứng

- Chưa cài, chưa chạy 11 file test, chưa thử trên Laravel cụ thể.
- Chưa đọc kỹ `LaraCartServiceProvider`, `CartFee`, `CartSubItem`, cách tính `taxSummary` và cách xử lý lỗi coupon.
- Hành vi khi dùng chung giỏ qua nhiều thiết bị và cấu hình driver session khi triển khai chưa được đọc kỹ.
