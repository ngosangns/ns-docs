---
area: technology
domain: algorithms
type: guide
title: Ads Top 4 Worst 1 Puzzle
description: "Phân tích bài toán chọn quảng cáo tốt nhất trong 1 triệu quảng cáo với hàm F trả top 4 và hàm G trả tệ nhất, mỗi hàm dùng một lần; chỉ ra vì sao không giải được nếu thiếu giả định và kiểm chứng bằng script nhỏ."
timestamp: "2026-12-28T00:00:00.000Z"
tags:
  - technology
  - algorithm
  - puzzle
  - interview
  - assumptions
---

# Ads Top 4 Worst 1 Puzzle

Bài toán được chia sẻ như một câu hỏi phỏng vấn thuật toán: có 1 triệu quảng cáo, một hàm `F(query, set_of_ads)` trả về 4 quảng cáo tốt nhất trong tập, một hàm `G(query, set_of_ads)` trả về quảng cáo tệ nhất trong tập, query là cố định, và mỗi hàm chỉ được dùng đúng một lần. Hãy tìm quảng cáo tốt nhất trong 1 triệu quảng cáo. Ảnh chụp màn hình dừng ở phần "Solution 3" với chữ "Reject", không có lời giải cuối, nên bài này phân tích lại từ đề bài và kiểm chứng bằng một script nhỏ.

## Phát biểu lại cho gọn

Có một tập gồm N = 1.000.000 quảng cáo, mỗi quảng cáo có một thứ hạng cố định theo query đã cho (không có hai quảng cáo nào bằng điểm nhau nếu coi thứ hạng là toàn phần). Ta không được xem điểm của từng quảng cáo. Ta chỉ được gọi:

- `F` một lần: nhận một tập quảng cáo, trả về 4 quảng cáo tốt nhất trong tập đó.
- `G` một lần: nhận một tập quảng cáo, trả về 1 quảng cáo tệ nhất trong tập đó.

Mục tiêu là chỉ ra đúng một quảng cáo tốt nhất trong toàn bộ 1 triệu quảng cáo.

Điểm mấu chốt là đề bài chỉ nói "tập" và "trả về 4 quảng cáo tốt nhất", không nói rõ: `F` có trả về theo thứ tự từ tốt nhất đến tệ nhất không, 4 kết quả có bắt buộc khác nhau không, `F` có chấp nhận phần tử trùng lặp không, và khi gọi `G` có được phép truyền tập rỗng hoặc tập 1 phần tử không. Chính các chi tiết này quyết định bài toán có lời giải hay không.

## Kiểm tra tính giải được của đề bài như đang viết

Theo cách hiểu thông thường nhất của chữ "set" và được dùng trong các lời giải bị từ chối trong ảnh, ta có các giả định:

1. Tập quảng cáo là tập hợp các ID không trùng nhau; không được nhân bản một quảng cáo thành nhiều phần tử.
2. `F` trả về 4 ID tốt nhất nhưng không nói thứ tự giữa 4 ID đó; 4 ID là 4 quảng cáo phân biệt.
3. `G` trả về ID quảng cáo tệ nhất trong tập; không trả về điểm hay thứ hạng của các quảng cáo còn lại.
4. Mỗi hàm gọi đúng một lần, query cố định, không được sửa điểm hay thay đổi thứ hạng.

Với bốn giả định này, bài toán **không giải được**. Lý do như sau:

Bước 1, gọi `F` trên toàn bộ 1 triệu quảng cáo (hoặc trên bất kỳ tập nào chứa quảng cáo tốt nhất; cách an toàn nhất là gọi trên toàn bộ). Kết quả là 4 ứng viên `{a, b, c, d}`. Vì `F` không cho biết thứ tự, cả 4 ứng viên đều có thể là quảng cáo tốt nhất; chỉ biết quảng cáo tốt nhất chắc chắn nằm trong 4 ứng viên này.

Bước 2, chỉ còn một lần gọi `G`. Ta chọn một tập S để hỏi `G`. Có hai trường hợp:

- Nếu S chứa quảng cáo ngoài 4 ứng viên, quảng cáo ngoài đó tệ hơn cả 4 ứng viên (vì 4 ứng viên là top 4 toàn cục). Vì vậy `G(S)` sẽ là một quảng cáo ngoài top 4 hoặc một ứng viên nếu S chỉ gồm các ứng viên; nếu S trộn ứng viên với quảng cáo ngoài, quảng cáo tệ nhất chắc chắn là quảng cáo ngoài, không giúp phân biệt thứ tự của 4 ứng viên.
- Nếu S chỉ gồm các ứng viên trong top 4, `G(S)` chỉ cho biết phần tử tệ nhất của S. Nếu S có 2 ứng viên, ta loại được 1 ứng viên, còn 3 ứng viên có thể là tốt nhất. Nếu S có 3 hoặc 4 ứng viên, `G` vẫn chỉ loại được đúng 1 ứng viên tệ nhất, còn lại 3 ứng viên chưa biết ai tốt nhất. Nếu S có 1 ứng viên, `G` trả về chính ứng viên đó, không cung cấp thông tin gì.

Tóm lại, sau một lần gọi `F` và một lần gọi `G`, luôn còn ít nhất 3 quảng cáo có thể là quảng cáo tốt nhất mà mọi quan sát đều phù hợp. Không có chiến lược nào phân biệt được duy nhất một quảng cáo tốt nhất. Script kiểm chứng bằng cách duyệt mọi tập con của 4 ứng viên trên phiên bản 5 quảng cáo cho kết quả: số ứng viên tốt nhất còn mơ hồ trong trường hợp xấu nhất là 3, đạt được ngay khi `G` được gọi trên một tập 2 ứng viên.

## Vì sao các lời giải trong ảnh bị từ chối

**Cách 1: gọi `F` lấy top 4, rồi gọi `G` lên top 4, bỏ ứng viên tệ nhất, lặp lại đến khi còn 1.** Cách này đúng về ý tưởng nếu được gọi `G` nhiều lần: mỗi lần loại 1 ứng viên, cần tối đa 3 lần gọi `G` để tìm ra tốt nhất trong 4. Nhưng đề chỉ cho gọi `G` đúng một lần, nên bị từ chối là đúng.

**Cách 2: nhân tập 1 triệu lên thành 4 triệu rồi gọi `F`.** Nếu `F` chấp nhận multiset và trả về 4 phần tử có thể trùng ID, thì mỗi quảng cáo gốc được nhân 4 bản; 4 vị trí tốt nhất sẽ là 4 bản sao của cùng một quảng cáo tốt nhất. Khi đó chỉ cần gọi `F` một lần là biết đáp án, và có thể gọi `G` trên tập chỉ chứa đáp án để dùng đủ lượt nếu bắt buộc dùng cả hai hàm. Tuy nhiên cách này bị từ chối vì thông thường `F` nhận tập ID không trùng và trả về 4 quảng cáo phân biệt; nhân bản làm thay đổi bài toán hoặc không có tác dụng nếu hàm tự loại trùng.

**Cách 3: sửa điểm của 4 quảng cáo sau khi gọi `F` rồi dùng `G` để tìm quảng cáo tệ nhất, biến nó thành tốt nhất.** Cách này thay đổi thang điểm và thứ hạng đã cho; query được giả định là cố định và các hàm đánh giá trên cùng một thứ hạng. Nếu được tự sửa điểm thì bài toán không còn là bài toán ban đầu, nên bị từ chối là hợp lý.

## Những giả định làm bài toán có lời giải

Bài toán chỉ có lời giải khi bổ sung một trong các điều kiện sau. Mỗi điều kiện là một cách hiểu khác nhau, không phải mẹo để lách luật:

| Giả định bổ sung                                                               | Cách giải                                                                                                                                                                       | Ghi chú                                                                 |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| `F` trả về 4 quảng cáo đã sắp xếp từ tốt nhất đến tệ nhất                      | Gọi `F` trên toàn bộ 1 triệu; phần tử đầu tiên là quảng cáo tốt nhất. Gọi `G` trên tập một phần tử chứa đáp án (hoặc tập toàn bộ) để dùng đủ lượt nếu bắt buộc dùng cả hai hàm. | Chỉ cần một lần gọi `F`; `G` không còn vai trò tìm kiếm.                |
| `F` trả kèm điểm số tuyệt đối, so sánh được giữa các quảng cáo                 | Gọi `F` trên toàn bộ; chọn quảng cáo có điểm cao nhất trong 4 kết quả.                                                                                                          | Cần điểm cùng thang đo và không bị làm tròn.                            |
| `F` nhận multiset và giữ phần tử trùng                                         | Nhân mỗi quảng cáo thành 4 bản, gọi `F` trên 4 triệu phần tử; 4 kết quả là 4 bản sao của cùng ID tốt nhất.                                                                      | Thường bị coi là không hợp lệ với chữ "set"; cần hỏi rõ trước khi dùng. |
| Được gọi `G` nhiều lần (tối đa 3 lần sau `F`)                                  | Gọi `F` lấy top 4; mỗi lần gọi `G` trên 4 ứng viên để loại ứng viên tệ nhất; lặp đến khi còn 1.                                                                                 | Đúng bản chất của cách 1, chỉ khác ràng buộc số lần gọi.                |
| `G` trả về cả thứ hạng hoặc trả về danh sách tệ nhất theo thứ tự               | Dùng thông tin thứ hạng để phân biệt 4 ứng viên.                                                                                                                                | Đề đang nói `G` chỉ trả về một quảng cáo tệ nhất.                       |
| `F` trả về nhiều hơn 4, hoặc `G` trả về "tệ nhất" kèm so sánh với phần còn lại | Có thêm thông tin để thu hẹp; tuỳ định nghĩa cụ thể.                                                                                                                            | Là biến thể khác của đề.                                                |

Nếu chỉ được giữ nguyên đề như ảnh chụp và hiểu theo nghĩa tập hợp thông thường, câu trả lời đúng là **không có lời giải**; người phỏng vấn cần nói rõ giả định hoặc chấp nhận câu trả lời "không thể" kèm chứng minh. Trong phỏng vấn thật, ứng viên nên hỏi rõ các giả định về thứ tự, trùng lặp và số lần gọi trước khi lao vào code.

## Kiểm chứng bằng script nhỏ

Đoạn Python dưới đây là bản rút gọn của phép kiểm chứng: với 5 quảng cáo và `F` trả về top 4 không thứ tự, duyệt mọi tập con mà `G` có thể được gọi; với mỗi kết quả `G` trả về, đếm số quảng cáo vẫn có thể là tốt nhất trong một thứ hạng phù hợp với kết quả đó.

```python
from itertools import combinations, permutations

ads = list(range(5))

def F_unordered(ranking, subset):
    s = set(subset)
    return tuple(sorted([a for a in ranking if a in s][:4]))

def G_worst(ranking, subset):
    s = set(subset)
    if not s:
        return None
    return max([a for a in ranking if a in s], key=lambda a: ranking.index(a))

top4 = F_unordered(ads, ads)
possible_orders = list(permutations(top4))

def best_left_after_g(S):
    worlds = {}
    for order in possible_orders:
        ranking = list(order) + [a for a in ads if a not in order]
        r = G_worst(ranking, S)
        worlds.setdefault(r, set()).add(order[0])
    return min(len(v) for v in worlds.values())

results = {}
for k in range(1, 6):
    for S in combinations(ads, k):
        results[S] = best_left_after_g(set(S))

print('F tra ve:', top4)
print('So ung vien tot nhat con mo ho (it nhat):', min(results.values()))
print('Vi du goi G tren tap 2 ung vien:', results[(0, 1)])
```

Kết quả khi chạy trên máy cục bộ:

```text
F tra ve: (0, 1, 2, 3)
So ung vien tot nhat con mo ho (it nhat): 3
Vi du goi G tren tap 2 ung vien: 3
```

Kết quả này khớp với lập luận: dù chọn tập nào cho `G`, vẫn còn ít nhất 3 quảng cáo có thể là tốt nhất. Thử thêm hai biến thể: nếu `F` trả về có thứ tự thì phần tử đầu là đáp án; nếu `F` nhận multiset và giữ trùng lặp thì 4 bản sao của mỗi quảng cáo cho ra 4 bản sao của quảng cáo tốt nhất. Cả hai đều cần giả định mới không có trong đề gốc.

## Liên hệ trong vault

Bài này luyện tư duy hỏi rõ giả định trước khi giải, cùng tinh thần với điểm 1 và điểm 26 trong [System Design Interview Study Path](/Technology/System Design/Resources/System Design Interview Study Path). Với bài toán top K trong hệ thống lớn, xem thêm [Top K Problem Heavy Hitters](/Technology/System Design/Practices/Top K Problem Heavy Hitters).

> **See also:** [System Design Interview Study Path](/Technology/System Design/Resources/System Design Interview Study Path) · [Top K Problem Heavy Hitters](/Technology/System Design/Practices/Top K Problem Heavy Hitters)
