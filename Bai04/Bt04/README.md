# BÃ€I 4 - BT04: á»¨NG Dá»¤NG TÃNH ÄIá»‚M TRUNG BÃŒNH



## 1. Giá»›i thiá»‡u



XÃ¢y dá»±ng á»©ng dá»¥ng tÃ­nh Ä‘iá»ƒm trung bÃ¬nh há»c táº­p báº±ng **Node.js, Express Framework vÃ  Pug Template Engine**.



á»¨ng dá»¥ng cho phÃ©p ngÆ°á»i dÃ¹ng nháº­p há» tÃªn, Ä‘iá»ƒm thÆ°á»ng xuyÃªn, Ä‘iá»ƒm giá»¯a ká»³ vÃ  Ä‘iá»ƒm cuá»‘i ká»³. Há»‡ thá»‘ng tiáº¿p nháº­n dá»¯ liá»‡u báº±ng phÆ°Æ¡ng thá»©c POST, tÃ­nh Ä‘iá»ƒm trung bÃ¬nh theo trá»ng sá»‘ vÃ  hiá»ƒn thá»‹ káº¿t quáº£ xáº¿p loáº¡i.



### CÃ´ng nghá»‡ sá»­ dá»¥ng



- Node.js

- Express Framework

- Pug Template Engine

- HTML, CSS

- Render (Free Hosting)

- Git vÃ  GitHub



### CÃ´ng thá»©c tÃ­nh Ä‘iá»ƒm



Äiá»ƒm trung bÃ¬nh Ä‘Æ°á»£c tÃ­nh theo cÃ´ng thá»©c:



```javascript

const average = tx * 0.2 + gk * 0.3 + ck * 0.5;

```



Trong Ä‘Ã³:



- Äiá»ƒm thÆ°á»ng xuyÃªn: 20%.

- Äiá»ƒm giá»¯a ká»³: 30%.

- Äiá»ƒm cuá»‘i ká»³: 50%.



---



# PHáº¦N 1. THá»°C HIá»†N VÃ€ KIá»‚M TRA TRÃŠN MÃY CÃ NHÃ‚N (LOCALHOST)



## 1.1. Cáº¥u trÃºc thÆ° má»¥c dá»± Ã¡n



```text

Bt04/

â”‚

â”œâ”€â”€ app.js

â”œâ”€â”€ package.json

â”œâ”€â”€ package-lock.json

â”‚

â”œâ”€â”€ public/

â”‚   â””â”€â”€ style.css

â”‚

â”œâ”€â”€ views/

â”‚   â”œâ”€â”€ index.pug

â”‚   â””â”€â”€ result.pug

â”‚

â””â”€â”€ README.md

```



## 1.2. CÃ¡c lá»‡nh thá»±c hiá»‡n



**BÆ°á»›c 1: Má»Ÿ thÆ° má»¥c dá»± Ã¡n báº±ng PowerShell**



```powershell

cd "D:\\vkt\\CD-CNTT18A\\Node-JS\\Bai04\\Bt04"

```



**BÆ°á»›c 2: CÃ i Ä‘áº·t cÃ¡c thÆ° viá»‡n cáº§n thiáº¿t**



```powershell

npm install

```



**BÆ°á»›c 3: Khá»Ÿi cháº¡y á»©ng dá»¥ng**



```powershell

npm start

```



Náº¿u sá»­ dá»¥ng lá»‡nh cháº¡y trá»±c tiáº¿p:



```powershell

node app.js

```



**BÆ°á»›c 4: Truy cáº­p á»©ng dá»¥ng trÃªn trÃ¬nh duyá»‡t**



http://localhost:3000



## 1.3. Kiá»ƒm tra giao diá»‡n nháº­p Ä‘iá»ƒm



NgÆ°á»i dÃ¹ng nháº­p cÃ¡c thÃ´ng tin:



- Há» vÃ  tÃªn.

- Äiá»ƒm thÆ°á»ng xuyÃªn.

- Äiá»ƒm giá»¯a ká»³.

- Äiá»ƒm cuá»‘i ká»³.



Sau khi nháº­p Ä‘áº§y Ä‘á»§ thÃ´ng tin, nháº¥n nÃºt tÃ­nh Ä‘iá»ƒm Ä‘á»ƒ gá»­i dá»¯ liá»‡u Ä‘áº¿n mÃ¡y chá»§ báº±ng phÆ°Æ¡ng thá»©c POST.



![Giao diá»‡n nháº­p Ä‘iá»ƒm](images/Nhap-diem.png)



## 1.4. Kiá»ƒm tra káº¿t quáº£ tÃ­nh Ä‘iá»ƒm



Thá»­ nghiá»‡m vá»›i dá»¯ liá»‡u:



| Ná»™i dung | Äiá»ƒm |

|---|---:|

| Äiá»ƒm thÆ°á»ng xuyÃªn | 6 |

| Äiá»ƒm giá»¯a ká»³ | 7 |

| Äiá»ƒm cuá»‘i ká»³ | 8 |



Káº¿t quáº£ tÃ­nh toÃ¡n:



```text

Äiá»ƒm trung bÃ¬nh = 6 Ã— 20% + 7 Ã— 30% + 8 Ã— 50%

&#x20;               = 7.3

```



Káº¿t quáº£ hiá»ƒn thá»‹:



- Há» tÃªn: Theo thÃ´ng tin Ä‘Ã£ nháº­p.

- Äiá»ƒm trung bÃ¬nh: 7.3.

- Xáº¿p loáº¡i: KhÃ¡.



![Káº¿t quáº£ tÃ­nh Ä‘iá»ƒm](images/KQ-DTB.png)



## 1.5. Kiá»ƒm tra dá»¯ liá»‡u Ä‘áº§u vÃ o



á»¨ng dá»¥ng kiá»ƒm tra dá»¯ liá»‡u trÆ°á»›c khi tÃ­nh Ä‘iá»ƒm:



- KhÃ´ng cho phÃ©p bá» trá»‘ng há» tÃªn.

- KhÃ´ng cho phÃ©p bá» trá»‘ng cÃ¡c trÆ°á»ng Ä‘iá»ƒm.

- Äiá»ƒm pháº£i lÃ  sá»‘ há»£p lá»‡.

- Äiá»ƒm pháº£i náº±m trong khoáº£ng tá»« 0 Ä‘áº¿n 10.



Má»™t sá»‘ trÆ°á»ng há»£p kiá»ƒm tra:



**TrÆ°á»ng há»£p 1: Äá»ƒ trá»‘ng há» tÃªn**



![Kiá»ƒm tra dá»¯ liá»‡u trá»‘ng](images/Kiem-tra-du-lieu-dau-vao.1.png)



**TrÆ°á»ng há»£p 2: Nháº­p Ä‘iá»ƒm khÃ´ng há»£p lá»‡, lá»›n hÆ¡n 10**



![Kiá»ƒm tra Ä‘iá»ƒm khÃ´ng há»£p lá»‡](images/Kiem-tra-du-lieu-dau-vao.2.png)



**TrÆ°á»ng há»£p 3: Nháº­p Ä‘iá»ƒm khÃ´ng há»£p lá»‡, nhá» hÆ¡n 0**



![Kiá»ƒm tra Ä‘iá»ƒm khÃ´ng há»£p lá»‡](images/Kiem-tra-du-lieu-dau-vao.3.png)



**TrÆ°á»ng há»£p 4: Äá»ƒ trá»‘ng thÃ´ng tin Ä‘iá»ƒm**



![Kiá»ƒm tra dá»¯ liá»‡u trá»‘ng](images/Kiem-tra-du-lieu-dau-vao.4.png)



## 1.6. Xá»­ lÃ½ lá»—i báº±ng Middleware



á»¨ng dá»¥ng sá»­ dá»¥ng Middleware Ä‘á»ƒ xá»­ lÃ½ cÃ¡c trÆ°á»ng há»£p lá»—i.



**Middleware 404:** Xá»­ lÃ½ khi ngÆ°á»i dÃ¹ng truy cáº­p Ä‘Æ°á»ng dáº«n khÃ´ng tá»“n táº¡i.



**Middleware 500:** Xá»­ lÃ½ lá»—i phÃ¡t sinh trong quÃ¡ trÃ¬nh xá»­ lÃ½ trÃªn mÃ¡y chá»§.



![Middleware xá»­ lÃ½ lá»—i 404 vÃ  500](images/Middleware-xu-ly-loi.png)



**Kiá»ƒm tra lá»—i 404**



Truy cáº­p Ä‘Æ°á»ng dáº«n khÃ´ng tá»“n táº¡i:  http://localhost:3000/abcxyz



Há»‡ thá»‘ng hiá»ƒn thá»‹ thÃ´ng bÃ¡o khÃ´ng tÃ¬m tháº¥y trang.



![Kiá»ƒm tra lá»—i 404](images/Trang-loi-404.png)



**Kiá»ƒm tra lá»—i 500**



Sá»­ dá»¥ng route kiá»ƒm tra lá»—i táº¡m thá»i Ä‘á»ƒ kÃ­ch hoáº¡t Middleware 500. Sau khi kiá»ƒm tra thÃ nh cÃ´ng, route thá»­ nghiá»‡m Ä‘Ã£ Ä‘Æ°á»£c xÃ³a khá»i á»©ng dá»¥ng.



![Kiá»ƒm tra lá»—i 500](images/Trang-loi-500.png)



---



# PHáº¦N 2. TRIá»‚N KHAI á»¨NG Dá»¤NG TRÃŠN FREE HOSTING (RENDER)



## 2.1. ÄÆ°a mÃ£ nguá»“n lÃªn GitHub



Sá»­ dá»¥ng Git Ä‘á»ƒ quáº£n lÃ½ vÃ  Ä‘Æ°a mÃ£ nguá»“n dá»± Ã¡n lÃªn GitHub.



CÃ¡c lá»‡nh thá»±c hiá»‡n:



```powershell

git add .

git commit -m "Complete Bt04 Express grade calculator"

git push origin main

```



Repository GitHub:  https://github.com/VoKimTruc-109/Node-JS/tree/main/Bai04/Bt04



## 2.2. Táº¡o Web Service trÃªn Render



Truy cáº­p trang web:  https://render.com



CÃ¡c bÆ°á»›c triá»ƒn khai:



1\. ÄÄƒng nháº­p Render báº±ng tÃ i khoáº£n GitHub.

2\. Chá»n **New + â†’ Web Service**.

3\. Káº¿t ná»‘i repository `VoKimTruc-109/Node-JS`.

4\. Chá»n nhÃ¡nh triá»ƒn khai `main`.

5\. Cáº¥u hÃ¬nh thÃ´ng tin dá»‹ch vá»¥ nhÆ° sau:



| Thuá»™c tÃ­nh | GiÃ¡ trá»‹ |

|---|---|

| Name | Bt04 |

| Language | Node |

| Branch | main |

| Root Directory | Bai04/Bt04 |

| Build Command | npm install |

| Start Command | node app.js |

| Instance Type | Free |



6\. Chá»n gÃ³i Free vÃ  nháº¥n **Deploy Web Service**.

7\. Chá» Render cÃ i Ä‘áº·t thÆ° viá»‡n vÃ  khá»Ÿi cháº¡y á»©ng dá»¥ng.



## Triá»ƒn khai Render thÃ nh cÃ´ng



![Render](images/tao-Render-thanh-cong.png)



## 2.3. Kiá»ƒm tra quÃ¡ trÃ¬nh triá»ƒn khai



Sau khi triá»ƒn khai, kiá»ƒm tra Logs Ä‘á»ƒ xÃ¡c nháº­n á»©ng dá»¥ng khá»Ÿi cháº¡y thÃ nh cÃ´ng.



Render hiá»ƒn thá»‹ tráº¡ng thÃ¡i dá»‹ch vá»¥ hoáº¡t Ä‘á»™ng (**Live**) khi quÃ¡ trÃ¬nh triá»ƒn khai hoÃ n táº¥t.



![Render Logs](images/Render-Logs.png)



## 2.4. Kiá»ƒm tra á»©ng dá»¥ng trÃªn Render



**ÄÆ°á»ng link á»©ng dá»¥ng Ä‘Ã£ triá»ƒn khai thÃ nh cÃ´ng:**



https://bt04-vpe7.onrender.com



Giao diá»‡n nháº­p Ä‘iá»ƒm trÃªn Render:



![Giao diá»‡n nháº­p Ä‘iá»ƒm trÃªn Render](images/Nhap-diem-tren-Render.png)



Káº¿t quáº£ tÃ­nh Ä‘iá»ƒm trÃªn Render:



![Káº¿t quáº£ tÃ­nh Ä‘iá»ƒm trÃªn Render](images/KQ-DTB-tren-Render.png)



## 2.5. Cáº­p nháº­t á»©ng dá»¥ng thÃ´ng qua GitHub



Äá»ƒ kiá»ƒm tra kháº£ nÄƒng tá»± Ä‘á»™ng triá»ƒn khai, cáº­p nháº­t ná»™i dung trang káº¿t quáº£ vá»›i thÃ´ng tin phiÃªn báº£n:



```text

PhiÃªn báº£n 1.1 - Cáº­p nháº­t á»©ng dá»¥ng

```



Sau Ä‘Ã³ thá»±c hiá»‡n:



```powershell

git add .

git commit -m "Update Bt04 result page version 1.1"

git push origin main

```



Render tá»± Ä‘á»™ng nháº­n thay Ä‘á»•i tá»« GitHub vÃ  triá»ƒn khai phiÃªn báº£n má»›i.



![Render tá»± Ä‘á»™ng triá»ƒn khai phiÃªn báº£n cáº­p nháº­t](images/Render-Events.png)



Sau khi triá»ƒn khai hoÃ n táº¥t, truy cáº­p láº¡i á»©ng dá»¥ng Ä‘á»ƒ kiá»ƒm tra ná»™i dung phiÃªn báº£n má»›i.



---



# 3. Káº¾T LUáº¬N



CÃ¡c chá»©c nÄƒng Ä‘Ã£ thá»±c hiá»‡n:



- XÃ¢y dá»±ng giao diá»‡n nháº­p thÃ´ng tin báº±ng Pug.

- Tiáº¿p nháº­n dá»¯ liá»‡u báº±ng phÆ°Æ¡ng thá»©c POST.

- TÃ­nh Ä‘iá»ƒm trung bÃ¬nh theo trá»ng sá»‘ 20%, 30%, 50%.

- Hiá»ƒn thá»‹ Ä‘iá»ƒm trung bÃ¬nh vÃ  xáº¿p loáº¡i.

- Kiá»ƒm tra dá»¯ liá»‡u Ä‘áº§u vÃ o.

- Xá»­ lÃ½ lá»—i 404 vÃ  500 báº±ng Middleware.

- ÄÆ°a mÃ£ nguá»“n lÃªn GitHub.

- Triá»ƒn khai á»©ng dá»¥ng thÃ nh cÃ´ng trÃªn Render vá»›i gÃ³i Free.

- Kiá»ƒm tra cáº­p nháº­t á»©ng dá»¥ng tá»± Ä‘á»™ng thÃ´ng qua GitHub.




